---
title: "规则分流与 TUN 模式配置原理：彻底解决终端与桌面软件不走代理"
description: "深入浅出讲解代理客户端的 Rule 规则分流、Global 全局、系统代理（System Proxy）与虚拟网卡 TUN 模式的底层工作区别。"
jsonLd: {"@context":"https://schema.org","@graph":[{"@type":"HowTo","headline":"规则分流与 TUN 模式配置原理（系统代理 vs 虚拟网卡）","name":"规则分流与 TUN 模式配置原理（系统代理 vs 虚拟网卡）","description":"深入浅出讲解代理客户端的 Rule 规则分流、Global 全局、系统代理（System Proxy）与虚拟网卡 TUN 模式的底层工作区别。","author":{"@type":"Organization","name":"机场查博士"}},{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":"开了 TUN 模式后，还需要在终端里手动写 export http_proxy 吗？","acceptedAnswer":{"@type":"Answer","text":"不需要！TUN 模式工作在网络层虚拟网卡上，所有终端命令行都会自动进入 Clash 规则引擎分流。"}},{"@type":"Question","name":"为什么开启 TUN 模式时提示需要管理员权限？","acceptedAnswer":{"@type":"Answer","text":"因为创建虚拟网卡（Wintun / utun）并修改系统路由表属于操作系统底层操作，必须通过服务模式（Service Mode）授权。"}},{"@type":"Question","name":"TUN 模式开着会影响国内游戏（如英雄联盟、原神、CS2 国服）的延迟吗？","acceptedAnswer":{"@type":"Answer","text":"只要你的模式选的是 Rule（规则分流），国内 IP 段都会匹配 `GEOIP,CN,DIRECT` 走本地直连。但为追求极致零干扰，打国服竞技游戏时可临时关闭 TUN。"}},{"@type":"Question","name":"手机端（Shadowrocket / v2rayNG）需要手动开 TUN 吗？","acceptedAnswer":{"@type":"Answer","text":"手机操作系统本身就是通过系统级 VPN 接口（本质就是 TUN）接管全部 App 流量的，所以手机端不需要额外设置，默认就是全局接管 + 规则分流。"}}]}]}
---

# 规则分流与 TUN 模式配置原理（系统代理 vs 虚拟网卡）

<div class="answer-first-box">
  <div class="answer-first-title">TL;DR 核心原理与结论</div>
  <p style="margin:0; line-height:1.7;">
    新手开启“系统代理”后浏览器能上 Google，但 <strong>CMD 终端、Git、Python、Cursor 或外服游戏依然报错超时</strong>——原因在于系统代理只管 HTTP/HTTPS 浏览器流量。开启 <strong>TUN 模式（虚拟网卡）</strong> 后，客户端会在系统底层接管所有 TCP/UDP/ICMP 流量，结合 <strong>Rule（规则分流）</strong> 实现“全软件智能国内外分流”。
  </p>
</div>

## 原理与流程示意图

<div class="lab-card" style="margin:16px 0 24px; overflow-x:auto;">
  <svg viewBox="0 0 760 96" width="100%" height="96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="技术原理流程图">
    <defs>
      <marker id="w-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
      </marker>
    </defs>
    <rect x="10" y="18" width="156" height="60" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      <text x="88" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">1. 软件发起请求</text>
      <text x="88" y="64" text-anchor="middle" font-size="11" fill="#475569">浏览器 / 终端 / 游戏</text><line x1="166" y1="48" x2="196" y2="48" stroke="#2563eb" stroke-width="2" marker-end="url(#w-arrow)" /><rect x="200" y="18" width="156" height="60" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      <text x="278" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">2. 流量接管层</text>
      <text x="278" y="64" text-anchor="middle" font-size="11" fill="#475569">系统代理 vs TUN 虚拟网卡</text><line x1="356" y1="48" x2="386" y2="48" stroke="#2563eb" stroke-width="2" marker-end="url(#w-arrow)" /><rect x="390" y="18" width="156" height="60" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      <text x="468" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">3. Rule 规则匹配</text>
      <text x="468" y="64" text-anchor="middle" font-size="11" fill="#475569">GEOIP:CN / Domain 列表</text><line x1="546" y1="48" x2="576" y2="48" stroke="#2563eb" stroke-width="2" marker-end="url(#w-arrow)" /><rect x="580" y="18" width="156" height="60" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      <text x="658" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">4. 精准分流出口</text>
      <text x="658" y="64" text-anchor="middle" font-size="11" fill="#475569">国内直连 · 海外走专线</text>
  </svg>
</div>

## 一、系统代理（System Proxy）vs TUN 模式核心差异

| 对比维度 | 系统代理 (System Proxy) | TUN 模式（虚拟网卡模式） |
| :--- | :--- | :--- |
| **接管范围** | 仅支持读取系统代理设置的软件（Chrome、Edge 等） | **系统全局所有软件**（终端、Git、Docker、UWP、游戏） |
| **协议支持** | HTTP / SOCKS5 (主要是 TCP) | TCP + **UDP** + ICMP |
| **权限要求** | 普通用户权限即可 | 需管理员权限安装/启用系统服务（Service Mode） |
| **耗电与占用** | 极低 | 略高一丁点，日常电脑可忽略 |
| **适用场景** | 日常纯网页浏览与看视频 | **程序员终端开发、AI 桌面端、需要 UDP 的应用** |

## 二、在 Clash Verge Rev 中开启 TUN 模式的 3 个步骤

### Step 1：安装服务模式（Windows / macOS）
打开 Clash Verge Rev → 进入左侧 **“设置（Settings）”** → 找到 **“Clash 设置” -> “服务模式（Service Mode）”** → 点击右侧地球/盾牌图标安装并授权管理员权限。

### Step 2：开启 TUN 模式开关
回到 Clash Verge Rev 主页或设置页，打开 **“TUN 模式（Tun Mode）”** 开关。此时如果你之前开着系统代理，可以关闭系统代理（避免双重代理冲突），只留 TUN 模式即可。

### Step 3：验证终端流量是否已接管
打开终端（PowerShell / Terminal）输入：`curl -I https://www.google.com`，如果直接返回 `HTTP/2 200` 状态码，说明 TUN 模式已成功接管命令行流量！

## 常见问题解答（FAQ）

### 开了 TUN 模式后，还需要在终端里手动写 export http_proxy 吗？

不需要！TUN 模式工作在网络层虚拟网卡上，所有终端命令行都会自动进入 Clash 规则引擎分流。

### 为什么开启 TUN 模式时提示需要管理员权限？

因为创建虚拟网卡（Wintun / utun）并修改系统路由表属于操作系统底层操作，必须通过服务模式（Service Mode）授权。

### TUN 模式开着会影响国内游戏（如英雄联盟、原神、CS2 国服）的延迟吗？

只要你的模式选的是 Rule（规则分流），国内 IP 段都会匹配 `GEOIP,CN,DIRECT` 走本地直连。但为追求极致零干扰，打国服竞技游戏时可临时关闭 TUN。

### 手机端（Shadowrocket / v2rayNG）需要手动开 TUN 吗？

手机操作系统本身就是通过系统级 VPN 接口（本质就是 TUN）接管全部 App 流量的，所以手机端不需要额外设置，默认就是全局接管 + 规则分流。

<RelatedReading :items="[{'title':'客户端已开启但软件不走代理','desc':'系统代理端口冲突、UWP 回环与终端代理不生效全解。','href':'/help/proxy-not-working-fix.html','tag':'故障排查'},{'title':'Clash Verge Rev 安装与配置教程','desc':'Clash Verge Rev 完整安装与功能拆解。','href':'/wiki/clash-verge-tutorial.html','tag':'客户端教程'},{'title':'ChatGPT / Claude / Gemini 防风控网络设置','desc':'搭配 TUN 模式让 Claude Code / Cursor 稳定运行。','href':'/wiki/ai-network-setup.html','tag':'进阶教程'},{'title':'流量异常消耗过快原因','desc':'开启 TUN 后防止 Windows 更新与网盘偷跑流量的注意事项。','href':'/help/high-data-usage-fix.html','tag':'故障排查'}]" />

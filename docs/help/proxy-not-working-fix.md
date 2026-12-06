---
title: "客户端已开启但软件不走代理：系统代理冲突与 TUN 排查全解"
description: "明明连上了机场节点、延迟也有数字，但浏览器、Git、终端、Python 或特定桌面软件依然直连报错？5 步彻底解决不走代理问题。"
jsonLd: {"@context":"https://schema.org","@graph":[{"@type":"HowTo","name":"客户端已开启但软件不走代理（系统代理与 TUN 排查）","description":"明明连上了机场节点、延迟也有数字，但浏览器、Git、终端、Python 或特定桌面软件依然直连报错？5 步彻底解决不走代理问题。","step":[{"@type":"HowToStep","name":"Step 1 查主开关","text":"系统代理已变蓝/红开启"},{"@type":"HowToStep","name":"Step 2 排插件冲突","text":"关闭 SwitchyOmega 等扩展"},{"@type":"HowToStep","name":"Step 3 开 TUN 模式","text":"接管终端与非标软件"},{"@type":"HowToStep","name":"Step 4 查连接日志","text":"在 Connections 看流量去向"}]},{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":"为什么我开了系统代理，Windows 11 设置里“手动设置代理”还是显示关闭？","acceptedAnswer":{"@type":"Answer","text":"部分安全软件（如 360、火绒特定防护或公司域控策略）会锁死或还原系统代理设置，导致 Clash 写入失败。此时直接开启“TUN 模式”可以绕过系统代理限制。"}},{"@type":"Question","name":"Chrome 开了“安全 DNS（DoH）”会影响代理分流吗？","acceptedAnswer":{"@type":"Answer","text":"有时会造成影响。如果开启了浏览器内置的国内 DoH，可能导致分流域名判断异常，建议在浏览器隐私设置中关闭或设为默认，让 Clash 统一接管 DNS。"}},{"@type":"Question","name":"同时开着 Clash 和游戏加速器（UU/雷神）会冲突吗？","acceptedAnswer":{"@type":"Answer","text":"会！两者同时修改虚拟网卡或路由表极易导致断网，用哪个就先彻底退出另一个。"}},{"@type":"Question","name":"macOS 上开了代理，为什么终端 ping google.com 还是超时？","acceptedAnswer":{"@type":"Answer","text":"注意 `ping` 命令走的是 ICMP 协议而不是 HTTP 协议！系统代理完全不代理 `ping`，请改用 `curl -I https://www.google.com` 测试，或者开启 TUN 模式。"}}]}]}
---

# 客户端已开启但软件不走代理（系统代理与 TUN 排查）

<div class="answer-first-box">
  <div class="answer-first-title">TL;DR 核心排障结论</div>
  <p style="margin:0; line-height:1.7;">
    节点测速正常却打不开网页或终端报错，通常是因为：<strong>① 忘记打开客户端的「系统代理」开关</strong>；<strong>② 浏览器扩展（如 SwitchyOmega / 广告插件）劫持覆盖了系统代理</strong>；<strong>③ 终端/桌面开发工具（Git/Cursor/Python）根本不走系统代理，必须开启「TUN 模式」</strong>。
  </p>
</div>

## 标准化排查流程

<div class="lab-card" style="margin:16px 0 24px; overflow-x:auto;">
  <svg viewBox="0 0 760 96" width="100%" height="96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="故障排查流程图">
    <defs>
      <marker id="h-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
      </marker>
    </defs>
    <rect x="10" y="18" width="156" height="60" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      <text x="88" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Step 1 查主开关</text>
      <text x="88" y="64" text-anchor="middle" font-size="11" fill="#475569">系统代理已变蓝/红开启</text><line x1="166" y1="48" x2="196" y2="48" stroke="#2563eb" stroke-width="2" marker-end="url(#h-arrow)" /><rect x="200" y="18" width="156" height="60" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      <text x="278" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Step 2 排插件冲突</text>
      <text x="278" y="64" text-anchor="middle" font-size="11" fill="#475569">关闭 SwitchyOmega 等扩展</text><line x1="356" y1="48" x2="386" y2="48" stroke="#2563eb" stroke-width="2" marker-end="url(#h-arrow)" /><rect x="390" y="18" width="156" height="60" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      <text x="468" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Step 3 开 TUN 模式</text>
      <text x="468" y="64" text-anchor="middle" font-size="11" fill="#475569">接管终端与非标软件</text><line x1="546" y1="48" x2="576" y2="48" stroke="#2563eb" stroke-width="2" marker-end="url(#h-arrow)" /><rect x="580" y="18" width="156" height="60" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      <text x="658" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Step 4 查连接日志</text>
      <text x="658" y="64" text-anchor="middle" font-size="11" fill="#475569">在 Connections 看流量去向</text>
  </svg>
</div>

## 一、不同软件不走代理的精准定位表

| 症状表现 | 原因定位 | 精准解决方法 |
| :--- | :--- | :--- |
| **所有浏览器都打不开 Google** | 没开“系统代理”，或浏览器装了冲突代理插件 | 打开 Clash“系统代理”；停用浏览器第三方代理插件 |
| **Chrome 能上，但终端 curl / git / Claude CLI 报错** | 命令行工具默认不读取 Windows/Mac 系统代理 | 开启 Clash Verge Rev 的 **TUN 模式**，或设 `HTTP_PROXY` |
| **Edge / 微软商店 / UWP 应用连不上** | Windows UWP 应用默认禁止回环本地代理 | 开启 TUN 模式，或使用 Clash 自带的“UWP 回环解除”工具 |
| **小火箭已连接，但 Safari 打不开海外站** | 全局路由误选成了“直连（Direct）” | 把小火箭首页“全局路由”改回 **“配置（Config）”** |

## 二、3 步快速验证流量是否真的进了客户端

### Step 1：打开客户端的“连接（Connections）”监控面板
在 Clash Verge Rev 左侧点击 **“连接（Connections）”**，然后去浏览器或终端访问一次 `google.com`。
- **如果列表里出现了 google.com 的连接记录**，且右侧显示走的是你的代理节点名 → 说明客户端已经成功接管，问题出在节点本身或 DNS。
- **如果列表里根本没有任何记录** → 说明该软件根本没有把流量发给 Clash！请检查系统代理端口或开启 **TUN 模式**。

### Step 2：排查浏览器代理扩展与杀毒软件
卸载或禁用浏览器里多余的 VPN 插件、广告拦截器自带的代理设置，确保浏览器代理设置处于“使用系统代理设置”。

### Step 3：开启 TUN 模式接管全局软件
详见 [规则分流与 TUN 模式配置原理](/wiki/rules-and-tun-mode.html)，安装服务模式后打开 TUN 开关即可接管 100% 桌面应用与终端流量。

## 常见问题解答（FAQ）

### 为什么我开了系统代理，Windows 11 设置里“手动设置代理”还是显示关闭？

部分安全软件（如 360、火绒特定防护或公司域控策略）会锁死或还原系统代理设置，导致 Clash 写入失败。此时直接开启“TUN 模式”可以绕过系统代理限制。

### Chrome 开了“安全 DNS（DoH）”会影响代理分流吗？

有时会造成影响。如果开启了浏览器内置的国内 DoH，可能导致分流域名判断异常，建议在浏览器隐私设置中关闭或设为默认，让 Clash 统一接管 DNS。

### 同时开着 Clash 和游戏加速器（UU/雷神）会冲突吗？

会！两者同时修改虚拟网卡或路由表极易导致断网，用哪个就先彻底退出另一个。

### macOS 上开了代理，为什么终端 ping google.com 还是超时？

注意 `ping` 命令走的是 ICMP 协议而不是 HTTP 协议！系统代理完全不代理 `ping`，请改用 `curl -I https://www.google.com` 测试，或者开启 TUN 模式。

<RelatedReading :items="[{'title':'规则分流与 TUN 模式配置原理','desc':'彻底解决终端命令行与桌面应用不走代理的核心教程。','href':'/wiki/rules-and-tun-mode.html','tag':'技术教程'},{'title':'Clash Verge Rev 安装与配置教程','desc':'查看系统代理开关与服务模式安装位置。','href':'/wiki/clash-verge-tutorial.html','tag':'客户端教程'},{'title':'ChatGPT / Claude / Gemini 防风控网络设置','desc':'让 Cursor 与 Claude Code 终端稳定走代理的实操配置。','href':'/wiki/ai-network-setup.html','tag':'进阶教程'},{'title':'机场连不上/节点全部超时排查','desc':'如果 Connections 里有记录但全部 Timeout，请看这篇。','href':'/help/connection-timeout-fix.html','tag':'故障排查'}]" />

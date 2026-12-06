---
title: "Clash Verge Rev 安装与配置教程（2026 Windows / macOS 最新保姆级）"
description: "2026 年最全 Clash Verge Rev（基于 Mihomo 内核）下载安装、导入 VLESS 订阅、开启系统代理与 TUN 模式图文步骤教程。"
jsonLd: {"@context":"https://schema.org","@graph":[{"@type":"HowTo","headline":"Clash Verge Rev 安装与配置教程（Windows / macOS）","name":"Clash Verge Rev 安装与配置教程（Windows / macOS）","description":"2026 年最全 Clash Verge Rev（基于 Mihomo 内核）下载安装、导入 VLESS 订阅、开启系统代理与 TUN 模式图文步骤教程。","author":{"@type":"Organization","name":"机场查博士"}},{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":"为什么我双击 Clash Verge Rev 桌面图标打不开或白屏？","acceptedAnswer":{"@type":"Answer","text":"Windows 用户需确保系统已安装 Microsoft Edge WebView2 Runtime；如果之前装过老版本，建议右键“以管理员身份运行”或重装最新版安装包。"}},{"@type":"Question","name":"导入订阅时报错 Error / Fetch failed 怎么办？","acceptedAnswer":{"@type":"Answer","text":"先检查是否复制了完整链接（不要带多余空格）；若本地宽带屏蔽了订阅域名的直连请求，可右键订阅卡片选择“编辑信息”，勾选“使用代理更新”或联系机场换备用订阅域名。"}},{"@type":"Question","name":"退出软件后浏览器上不了国内网站了怎么恢复？","acceptedAnswer":{"@type":"Answer","text":"如果软件异常崩溃退出时没有自动关闭 Windows 系统代理，只需重新打开并正常退出 Clash Verge Rev，或在 Windows 设置 -> 网络和 Internet -> 代理 中关闭“使用代理服务器”。"}},{"@type":"Question","name":"开机自启在哪里设置？","acceptedAnswer":{"@type":"Answer","text":"在 Clash Verge Rev 的“设置” -> “系统设置”中，直接勾选“开机自启（Auto Launch）”和“静默启动（Silent Start）”即可。"}}]}]}
---

# Clash Verge Rev 安装与配置教程（Windows / macOS）

<div class="answer-first-box">
  <div class="answer-first-title">TL;DR 核心原理与结论</div>
  <p style="margin:0; line-height:1.7;">
    <strong>Clash Verge Rev</strong> 是目前桌面端（Windows / macOS / Linux）最主流的开源代理客户端，内置最新 <strong>Mihomo (Clash Meta) 内核</strong>，原生完美支持 VLESS 与 Hysteria2。整个配置只需 3 分钟：<strong>安装软件 → 在“订阅”粘贴链接导入 → 开启主页“系统代理”</strong>。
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
      <text x="88" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Step 1 下载安装</text>
      <text x="88" y="64" text-anchor="middle" font-size="11" fill="#475569">GitHub 官方 Releases</text><line x1="166" y1="48" x2="196" y2="48" stroke="#2563eb" stroke-width="2" marker-end="url(#w-arrow)" /><rect x="200" y="18" width="156" height="60" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      <text x="278" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Step 2 导入订阅</text>
      <text x="278" y="64" text-anchor="middle" font-size="11" fill="#475569">粘贴机场 Clash URL</text><line x1="356" y1="48" x2="386" y2="48" stroke="#2563eb" stroke-width="2" marker-end="url(#w-arrow)" /><rect x="390" y="18" width="156" height="60" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      <text x="468" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Step 3 选择节点</text>
      <text x="468" y="64" text-anchor="middle" font-size="11" fill="#475569">Rule 模式 + 延迟测速</text><line x1="546" y1="48" x2="576" y2="48" stroke="#2563eb" stroke-width="2" marker-end="url(#w-arrow)" /><rect x="580" y="18" width="156" height="60" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      <text x="658" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Step 4 开启代理</text>
      <text x="658" y="64" text-anchor="middle" font-size="11" fill="#475569">系统代理 / TUN 模式</text>
  </svg>
</div>

## 一、安装前准备与版本选择

- **官方开源地址**：仅从 GitHub `clash-verge-rev/clash-verge-rev` Releases 页面下载，切勿从百度搜索广告下载未知捆绑包。
- **Windows 电脑**：通常选择 `Clash.Verge_x.x.x_x64-setup.exe` 安装包。
- **macOS 电脑**：Apple Silicon（M1/M2/M3/M4 芯片）选 `aarch64.dmg`；老款 Intel 芯片选 `x64.dmg`。

## 二、分步配置教程（Step-by-Step）

### Step 1：导入机场订阅链接
1. 登录你的机场官网（如 [闪电鼠](/brands/shandianshu.html) 或 [大佬云](/brands/dalaoyun.html)），点击“一键订阅”选择 **“复制订阅地址”**。
2. 打开 Clash Verge Rev，点击左侧菜单栏的 **“订阅（Profiles）”**。
3. 在顶部输入框中粘贴订阅链接，点击右侧 **“导入（Import）”** 按钮。
4. 导入成功后下方会出现一张订阅卡片，显示已用/总流量和到期时间，点击卡片确保其处于**蓝色选中激活状态**。

### Step 2：测速并选定节点
1. 点击左侧菜单栏的 **“代理（Proxies）”**。
2. 确认顶部模式保持在 **“规则（Rule）”**（千万不要误选全局或直连）。
3. 展开节点分组，点击右侧的 **WiFi / 闪电测速图标** 进行真连接测速，选择绿色低延迟的香港、日本、新加坡或美国节点。

### Step 3：开启系统代理（关键一步）
1. 回到左侧 **“设置（Settings）”** 或主页的开关面板。
2. 打开 **“系统代理（System Proxy）”** 开关。
3. （可选）如果你需要让命令行终端、Git、Cursor 等开发软件也走代理，可安装服务模式后开启 **“TUN 模式”**。

## 常见问题解答（FAQ）

### 为什么我双击 Clash Verge Rev 桌面图标打不开或白屏？

Windows 用户需确保系统已安装 Microsoft Edge WebView2 Runtime；如果之前装过老版本，建议右键“以管理员身份运行”或重装最新版安装包。

### 导入订阅时报错 Error / Fetch failed 怎么办？

先检查是否复制了完整链接（不要带多余空格）；若本地宽带屏蔽了订阅域名的直连请求，可右键订阅卡片选择“编辑信息”，勾选“使用代理更新”或联系机场换备用订阅域名。

### 退出软件后浏览器上不了国内网站了怎么恢复？

如果软件异常崩溃退出时没有自动关闭 Windows 系统代理，只需重新打开并正常退出 Clash Verge Rev，或在 Windows 设置 -> 网络和 Internet -> 代理 中关闭“使用代理服务器”。

### 开机自启在哪里设置？

在 Clash Verge Rev 的“设置” -> “系统设置”中，直接勾选“开机自启（Auto Launch）”和“静默启动（Silent Start）”即可。

<RelatedReading :items="[{'title':'Clash 专用机场推荐','desc':'原生兼容 Mihomo 内核与 VLESS 订阅的优质机场榜单。','href':'/tags/clash-jichang.html','tag':'场景选型'},{'title':'规则分流与 TUN 模式配置原理','desc':'解决终端、Git、Docker 不走代理的 TUN 开启指南。','href':'/wiki/rules-and-tun-mode.html','tag':'技术教程'},{'title':'订阅更新失败解决方法','desc':'订阅导入报错或更新超时的 5 种修复方案。','href':'/help/subscription-update-fix.html','tag':'故障排查'},{'title':'Windows v2rayN 配置教程','desc':'另一款极轻量 Windows 开源客户端教程。','href':'/wiki/v2rayn-tutorial.html','tag':'客户端教程'}]" />

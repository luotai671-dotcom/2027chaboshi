---
title: "iOS 小火箭（Shadowrocket）配置教程：2026 iPhone/iPad 完整使用指南"
description: "手把手教你在 iPhone / iPad 上下载正版 Shadowrocket（小火箭）、扫码或粘贴导入 VLESS 订阅、设置“配置”智能分流及防断流技巧。"
jsonLd: {"@context":"https://schema.org","@graph":[{"@type":"HowTo","headline":"iOS 小火箭（Shadowrocket）配置教程（iPhone / iPad）","name":"iOS 小火箭（Shadowrocket）配置教程（iPhone / iPad）","description":"手把手教你在 iPhone / iPad 上下载正版 Shadowrocket（小火箭）、扫码或粘贴导入 VLESS 订阅、设置“配置”智能分流及防断流技巧。","author":{"@type":"Organization","name":"机场查博士"}},{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":"为什么锁屏一段时间后，小火箭会自动断开？","acceptedAnswer":{"@type":"Answer","text":"进入小火箭底部“设置” -> “按需连接（On Demand）”，开启按需连接并勾选“在切换网络时保持”，可大幅减少锁屏或切 5G 断连。"}},{"@type":"Question","name":"小火箭更新订阅时报错或没有新节点怎么处理？","acceptedAnswer":{"@type":"Answer","text":"在设置 -> 订阅 -> 打开“打开时更新”；若某次更新报错，检查是不是需要临时挂着当前可用节点更新，或者在机场官网重新复制最新防失联订阅链接。"}},{"@type":"Question","name":"想用 ChatGPT App，小火箭节点选哪个地区？","acceptedAnswer":{"@type":"Answer","text":"不要选香港！请点选日本、新加坡或美国节点，并在全局路由为“配置”或“代理”下打开 ChatGPT App。"}},{"@type":"Question","name":"为什么连上小火箭后状态栏显示 VPN，但 Safari 打不开任何网页？","acceptedAnswer":{"@type":"Answer","text":"检查两点：1. 全局路由是否误选了“直连”；2. 点击“连通性测试”看当前选中的节点是否全部 Timeout（超时）。"}}]}]}
---

# iOS 小火箭（Shadowrocket）配置教程（iPhone / iPad）

<div class="answer-first-box">
  <div class="answer-first-title">TL;DR 核心原理与结论</div>
  <p style="margin:0; line-height:1.7;">
    iPhone 与 iPad 上最稳定的客户端是正版 <strong>Shadowrocket（小火箭）</strong>。安装后只需 3 步：<strong>右上角点 + 号添加订阅 → 全局路由设为「配置」→ 打开顶部连接开关</strong>。切勿使用来路不明的共享 ID 在手机系统“设置”里登录 iCloud，以免锁机风险。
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
      <text x="88" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Step 1 获取正版</text>
      <text x="88" y="64" text-anchor="middle" font-size="11" fill="#475569">外区 App Store 购买</text><line x1="166" y1="48" x2="196" y2="48" stroke="#2563eb" stroke-width="2" marker-end="url(#w-arrow)" /><rect x="200" y="18" width="156" height="60" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      <text x="278" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Step 2 导入订阅</text>
      <text x="278" y="64" text-anchor="middle" font-size="11" fill="#475569">一键唤醒 / 粘贴 URL</text><line x1="356" y1="48" x2="386" y2="48" stroke="#2563eb" stroke-width="2" marker-end="url(#w-arrow)" /><rect x="390" y="18" width="156" height="60" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      <text x="468" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Step 3 路由选“配置”</text>
      <text x="468" y="64" text-anchor="middle" font-size="11" fill="#475569">国内直连 · 海外分流</text><line x1="546" y1="48" x2="576" y2="48" stroke="#2563eb" stroke-width="2" marker-end="url(#w-arrow)" /><rect x="580" y="18" width="156" height="60" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      <text x="658" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Step 4 测速连接</text>
      <text x="658" y="64" text-anchor="middle" font-size="11" fill="#475569">选绿色低延迟节点</text>
  </svg>
</div>

## 一、如何安全下载正版 Shadowrocket？

- 中国大陆区 App Store 已下架该应用，搜到的免费“小火箭”均为山寨广告软件。
- **正确做法**：在 App Store（注意是 **App Store 商店内部**，不要去手机系统的“设置”里登录！）切换至美区或港区 Apple ID，搜索 **Shadowrocket**（开发者为 Shadow Launch Technology Limited，价格 $2.99 一次性买断）。

## 二、导入订阅与分流设置（Step-by-Step）

### Step 1：导入机场订阅
- **方法 A（一键导入）**：用 Safari 浏览器登录机场官网，点击“一键订阅” → 选择 **“导入到 Shadowrocket”**，弹窗点击“打开”即可自动完成。
- **方法 B（手动粘贴）**：复制机场订阅链接 → 打开小火箭 → 点击右上角 **`+`** 号 → 类型选择 **`Subscribe（订阅）`** → 将链接粘贴到 **`URL`** 栏 → 点击右上角“保存”。

### Step 2：设置“全局路由”为“配置”
在 Shadowrocket 首页找到 **“全局路由（Global Routing）”** 选项，点击进入并选择 **“配置（Config）”**！
- **配置（Config）**：智能分流，国内微信/淘宝/抖音走本地直连，海外 Google/YouTube 走节点。
- **代理（Proxy）**：全局代理，所有流量强行绕海外，国内软件会变慢且浪费流量。

### Step 3：连通性测试与开启开关
1. 点击首页的 **“连通性测试”**，等待节点右侧出现绿色数字（如 `112 ms`）。
2. 点选一个延迟最低的地区节点，拨动最上方的 **连接开关**，首次开启会提示“添加 VPN 配置”，点击“允许”并输入锁屏密码即可成功连接。

## 常见问题解答（FAQ）

### 为什么锁屏一段时间后，小火箭会自动断开？

进入小火箭底部“设置” -> “按需连接（On Demand）”，开启按需连接并勾选“在切换网络时保持”，可大幅减少锁屏或切 5G 断连。

### 小火箭更新订阅时报错或没有新节点怎么处理？

在设置 -> 订阅 -> 打开“打开时更新”；若某次更新报错，检查是不是需要临时挂着当前可用节点更新，或者在机场官网重新复制最新防失联订阅链接。

### 想用 ChatGPT App，小火箭节点选哪个地区？

不要选香港！请点选日本、新加坡或美国节点，并在全局路由为“配置”或“代理”下打开 ChatGPT App。

### 为什么连上小火箭后状态栏显示 VPN，但 Safari 打不开任何网页？

检查两点：1. 全局路由是否误选了“直连”；2. 点击“连通性测试”看当前选中的节点是否全部 Timeout（超时）。

<RelatedReading :items="[{'title':'iPhone 小火箭机场推荐','desc':'支持 Shadowrocket 一键唤醒导入的高性价比专线机场。','href':'/tags/shadowrocket-jichang.html','tag':'场景选型'},{'title':'sing-box 与 Stash 进阶教程','desc':'iOS 进阶用户的规则分流替代方案。','href':'/wiki/singbox-stash-tutorial.html','tag':'进阶教程'},{'title':'机场连不上/节点全部超时排查','desc':'全节点超时时的 60 秒自检流程。','href':'/help/connection-timeout-fix.html','tag':'故障排查'},{'title':'AI 工具专用机场推荐','desc':'iPhone 上稳定使用 ChatGPT / Claude / Gemini 的机场推荐。','href':'/tags/ai-jichang.html','tag':'场景选型'}]" />

---
title: "零基础新手上手教程：从注册机场到打开 Google 完整 3 步指引"
description: "2026 最新零基础科学上网入门教程，详细拆解注册买月付、安装 Clash Verge Rev / 小火箭、导入订阅并开启系统代理的全过程。"
jsonLd: {"@context":"https://schema.org","@graph":[{"@type":"Article","headline":"零基础新手上手教程（3 分钟快速跑通全流程）","description":"2026 最新零基础科学上网入门教程，详细拆解注册买月付、安装 Clash Verge Rev / 小火箭、导入订阅并开启系统代理的全过程。","author":{"@type":"Organization","name":"机场查博士"}},{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":"为什么我导入了订阅，节点也选了，Google 还是打不开？","acceptedAnswer":{"@type":"Answer","text":"90% 的新手忘记打开 Clash Verge Rev 主页的“系统代理（System Proxy）”开关，或者浏览器里安装了其他冲突的代理插件（如旧版 SwitchyOmega）。"}},{"@type":"Question","name":"iPhone 搜不到 Shadowrocket 怎么办？","acceptedAnswer":{"@type":"Answer","text":"中国大陆区 App Store 已下架该应用，需要退出国区账号，在 App Store 登录美区或港区 Apple ID 搜索下载正版。"}},{"@type":"Question","name":"节点延迟显示 Timeout（超时）是挂了吗？","acceptedAnswer":{"@type":"Answer","text":"可能是测试超时或该节点临时维护，先点击“更新订阅”获取最新端口，然后换另一个地区节点测试。"}},{"@type":"Question","name":"开着代理影响我打王者荣耀、刷抖音或看 B 站吗？","acceptedAnswer":{"@type":"Answer","text":"只要模式保持在“规则（Rule）”下，国内 App 全部走本地宽带直连，完全不影响网速也不扣机场流量。"}}]}]}
---

# 零基础新手上手教程（3 分钟快速跑通全流程）

<div class="answer-first-box">
  <div class="answer-first-title">TL;DR 核心结论</div>
  <p style="margin:0; line-height:1.7;">
    零基础第一次用机场，只需完成 <strong>3 个标准动作</strong>：① 注册机场并购买最低档<strong>月付</strong>套餐；② 根据设备下载正版开源客户端（Windows/Mac 用 <strong>Clash Verge Rev</strong>，iPhone 用 <strong>Shadowrocket</strong>，安卓用 <strong>v2rayNG / Clash Meta</strong>）；③ 复制订阅链接导入客户端并打开<strong>系统代理开关</strong>。
  </p>
</div>

## 流程与架构图解

<div class="lab-card" style="margin:16px 0 24px; overflow-x:auto;">
  <svg viewBox="0 0 760 96" width="100%" height="96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="流程示意图">
    <defs>
      <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
      </marker>
    </defs>
    <rect x="10" y="18" width="156" height="60" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      <text x="88" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Step 1 选购套餐</text>
      <text x="88" y="64" text-anchor="middle" font-size="11" fill="#475569">注册机场 · 选 8元月付</text><line x1="166" y1="48" x2="196" y2="48" stroke="#2563eb" stroke-width="2" marker-end="url(#arrow)" /><rect x="200" y="18" width="156" height="60" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      <text x="278" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Step 2 安装客户端</text>
      <text x="278" y="64" text-anchor="middle" font-size="11" fill="#475569">Clash Verge / 小火箭</text><line x1="356" y1="48" x2="386" y2="48" stroke="#2563eb" stroke-width="2" marker-end="url(#arrow)" /><rect x="390" y="18" width="156" height="60" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      <text x="468" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Step 3 导入订阅</text>
      <text x="468" y="64" text-anchor="middle" font-size="11" fill="#475569">复制订阅 URL 更新节点</text><line x1="546" y1="48" x2="576" y2="48" stroke="#2563eb" stroke-width="2" marker-end="url(#arrow)" /><rect x="580" y="18" width="156" height="60" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      <text x="658" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Step 4 开启代理</text>
      <text x="658" y="64" text-anchor="middle" font-size="11" fill="#475569">打开系统代理 + Rule模式</text>
  </svg>
</div>

## 一、各平台推荐客户端一览（认准正版，切勿乱下载）

| 使用设备 | 首选客户端 | 备选客户端 | 获取方式与费用 |
| :--- | :--- | :--- | :--- |
| **Windows 10/11** | **Clash Verge Rev** | v2rayN / FlClash | GitHub 开源免费 |
| **macOS (Intel/M芯片)** | **Clash Verge Rev** | Stash / Mihomo Party | GitHub 开源免费（Stash 收费） |
| **iPhone / iPad (iOS)** | **Shadowrocket (小火箭)** | Stash / Karing | 外区 App Store 买断（约 $2.99） |
| **Android (安卓手机)** | **v2rayNG** | Clash Meta / FlClash | GitHub Releases 免费下载 APK |

## 二、保姆级 3 步上手流程

### Step 1：注册机场账号并购买首月套餐
1. 从可信榜单（如 [新手入门机场推荐](/tags/beginner-jichang.html)）点击官方入口注册，建议使用常用邮箱（QQ/163/Gmail 均可，密码勿与其他网站重复）。
2. 进入“购买订阅”，第一单务必选择**最低档月付**（如 8 元档），有优惠码（如 `sd88`、`dly88`）记得填入抵扣。
3. 支付完成后返回“仪表盘/首页”，找到 **“一键订阅” -> “复制订阅地址”**。

### Step 2：安装客户端并导入订阅
- **电脑端（Clash Verge Rev）**：打开软件 → 左侧点 **“订阅（Profiles）”** → 顶部输入框粘贴订阅链接 → 点击 **“导入（Import）”**，看到订阅卡片出现且显示剩余流量即导入成功。
- **手机端（Shadowrocket）**：打开小火箭 → 右上角点 **“+”** → 类型选 **“Subscribe（订阅）”** → 粘贴 URL → 点击右上角完成保存。

### Step 3：测速选节点并开启代理开关
1. 进入客户端的 **“代理（Proxies）”** 页面，确保顶部模式选为 **“规则（Rule）”**。
2. 点击延迟测试按钮（闪电/WiFi图标），挑选一个有绿色毫秒数字（如 `45ms`）的香港、日本或新加坡节点选中。
3. **关键一步**：回到客户端主页，把 **“系统代理（System Proxy）”**（小火箭是顶部的连接开关）拨到开启状态。现在打开浏览器访问 `google.com` 测试即可！

## 常见问题解答（FAQ）

### 为什么我导入了订阅，节点也选了，Google 还是打不开？

90% 的新手忘记打开 Clash Verge Rev 主页的“系统代理（System Proxy）”开关，或者浏览器里安装了其他冲突的代理插件（如旧版 SwitchyOmega）。

### iPhone 搜不到 Shadowrocket 怎么办？

中国大陆区 App Store 已下架该应用，需要退出国区账号，在 App Store 登录美区或港区 Apple ID 搜索下载正版。

### 节点延迟显示 Timeout（超时）是挂了吗？

可能是测试超时或该节点临时维护，先点击“更新订阅”获取最新端口，然后换另一个地区节点测试。

### 开着代理影响我打王者荣耀、刷抖音或看 B 站吗？

只要模式保持在“规则（Rule）”下，国内 App 全部走本地宽带直连，完全不影响网速也不扣机场流量。

<RelatedReading :items="[{'title':'Clash Verge Rev 安装与配置教程','desc':'图文详解 Windows / Mac 端导入、TUN 模式与开机自启。','href':'/wiki/clash-verge-tutorial.html','tag':'客户端教程'},{'title':'iOS 小火箭（Shadowrocket）配置教程','desc':'iPhone 用户从导入到防后台断流完整设置。','href':'/wiki/shadowrocket-tutorial.html','tag':'客户端教程'},{'title':'Windows v2rayN 配置教程','desc':'轻量级开源客户端 v2rayN 详细使用手册。','href':'/wiki/v2rayn-tutorial.html','tag':'客户端教程'},{'title':'客户端已开启但软件不走代理','desc':'新手最常遇到的系统代理未生效排查方法。','href':'/help/proxy-not-working-fix.html','tag':'故障排查'}]" />

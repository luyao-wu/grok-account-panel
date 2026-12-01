# Grok 双账号

在 Orca 右侧栏查看两套 Grok 登录的周额度、重置时间和默认账号。面板可以切换已用和剩余百分比。时间显示为新加坡时间。

`src/quota-snapshot.ts` 提供示例额度、默认账号标记和采样时间。面板读取这份静态快照，可在本机修改。

```sh
orca plugin validate . --json
orca plugin test . --json
orca plugin check . --json
orca plugin open local.grok-account-panel --panel grok-account-panel --json
```

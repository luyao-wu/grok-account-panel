import { Badge, Box, Button, Heading, Progress, Row, Stack, Text, atom, read, set } from 'orca'
import { snapshot } from './quota-snapshot'

type Mode = 'remaining' | 'used'
type Account = (typeof snapshot.accounts)[number]

const mode = atom<Mode>('remaining')
const localTime = new Intl.DateTimeFormat('zh-CN', {
  timeZone: 'Asia/Singapore',
  month: 'numeric',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

function AccountCard({ account, display }: { account: Account; display: Mode }) {
  const remaining = 100 - account.usedPercent
  const percent = display === 'used' ? account.usedPercent : remaining
  const unit = display === 'used' ? '已用' : '剩余'
  return (
    <Box direction="column" gap="md" padding="md" border radius="md" background="card">
      <Row justify="between" align="start" gap="sm">
        <Stack gap="xs">
          <Row align="center" gap="sm">
            <Text weight="semibold">{account.name}</Text>
            {account.isDefault ? <Badge tone="accent">默认</Badge> : null}
          </Row>
          <Text muted size="xs">
            {account.resetsAt ? `${localTime.format(new Date(account.resetsAt))} 重置` : '重置时间暂不可用'}
          </Text>
        </Stack>
        <Text weight="semibold" tone={remaining === 0 ? 'danger' : 'neutral'}>{`${percent}%`}</Text>
      </Row>
      <Progress label={`${account.name}周额度${unit}`} labelHidden value={percent} />
    </Box>
  )
}

export default function Panel() {
  const display = read(mode)
  return (
    <Stack gap="md">
      <Row justify="between" align="center" gap="sm" wrap>
        <Heading level={2}>Grok 周额度</Heading>
        <Row gap="xs">
          <Button size="sm" variant={display === 'remaining' ? 'solid' : 'ghost'} onPress={() => set(mode, 'remaining')}>
            剩余
          </Button>
          <Button size="sm" variant={display === 'used' ? 'solid' : 'ghost'} onPress={() => set(mode, 'used')}>
            已用
          </Button>
        </Row>
      </Row>
      {snapshot.accounts.map((account) => <AccountCard key={account.name} account={account} display={display} />)}
      <Text muted size="xs">{`${localTime.format(new Date(snapshot.capturedAt))} 核验快照 · UTC+8`}</Text>
    </Stack>
  )
}

// 标题、说明和页脚
import { Card, Badge } from '@chrislincp/air-ui';

export default function Example() {
  return (
    <Card
      title="春日旅行"
      description="家庭相册"
      extra={<Badge>私密</Badge>}
      footer="昨天更新"
    >
      共 32 张照片，已同步到本地。
    </Card>
  );
}

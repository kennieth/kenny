import { Card, Row, Col, Statistic } from 'antd'
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  UserOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  FileTextOutlined,
} from '@ant-design/icons'
import dayjs from 'dayjs'

const Dashboard = () => {
  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>控制台</h2>
      
      {/* 统计卡片 */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="总用户数"
              value={12680}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#1677ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="订单数量"
              value={8846}
              prefix={<ShoppingCartOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="销售额"
              value={126560}
              prefix={<DollarOutlined />}
              suffix="元"
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="文档数"
              value={932}
              prefix={<FileTextOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
      </Row>

      {/* 趋势卡片 */}
      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Card title="日访问量趋势">
            <Statistic
              title="今日访问"
              value={8846}
              precision={0}
              valueStyle={{ color: '#3f8600' }}
              prefix={<ArrowUpOutlined />}
              suffix={
                <span style={{ fontSize: 14, color: '#3f8600' }}>+12.5%</span>
              }
            />
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="转化率">
            <Statistic
              title="当前转化"
              value={68.5}
              precision={1}
              valueStyle={{ color: '#cf1322' }}
              prefix={<ArrowDownOutlined />}
              suffix={
                <span style={{ fontSize: 14, color: '#cf1322' }}>-2.3%</span>
              }
            />
          </Card>
        </Col>
      </Row>

      {/* 时间信息 */}
      <Card title="系统信息" style={{ marginTop: 24 }}>
        <Row gutter={16}>
          <Col span={12}>
            <p>当前时间：{dayjs().format('YYYY-MM-DD HH:mm:ss')}</p>
          </Col>
          <Col span={12}>
            <p>星期：{dayjs().format('dddd')}</p>
          </Col>
        </Row>
      </Card>
    </div>
  )
}

export default Dashboard

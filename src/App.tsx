import { useState } from 'react'
import { Button, Card, Typography, Space } from 'antd'
import { PlusOutlined } from '@ant-design/icons'

const { Title, Text } = Typography

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: '#f0f2f5'
    }}>
      <Card
        style={{ width: 400, textAlign: 'center' }}
        bordered={false}
        shadow
      >
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <Title level={2}>Tauri React Counter</Title>

          <Text type="secondary">
            Click the button to increase:
          </Text>

          <div style={{
            fontSize: '72px',
            fontWeight: 'bold',
            color: '#1890ff',
            lineHeight: 1.2
          }}>
            {count}
          </div>

          <Button
            type="primary"
            size="large"
            icon={<PlusOutlined />}
            onClick={() => setCount(count + 1)}
          >
            Add
          </Button>
        </Space>
      </Card>
    </div>
  )
}

export default App

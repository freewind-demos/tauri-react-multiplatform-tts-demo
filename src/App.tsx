import { useState } from 'react'
import { Button, Card, Typography, Input, Select, Space, message } from 'antd'
import { SoundOutlined, StopOutlined } from '@ant-design/icons'

const { Title, Text } = Typography
const { TextArea } = Input

// 获取所有可用的语音
const getVoices = (): SpeechSynthesisVoice[] => {
  return speechSynthesis.getVoices()
}

// 检查浏览器是否支持 TTS
const isTTSSupported = typeof window !== 'undefined' && 'speechSynthesis' in window

function App() {
  const [text, setText] = useState('你好，这是一段测试文字。点击朗读按钮来听这段话。')
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [selectedVoice, setSelectedVoice] = useState<string>('')
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [speechRate, setSpeechRate] = useState(1)

  // 加载语音列表
  const loadVoices = () => {
    const availableVoices = getVoices()
    setVoices(availableVoices)
    if (availableVoices.length > 0 && !selectedVoice) {
      // 优先选择中文语音
      const chineseVoice = availableVoices.find(v =>
        v.lang.includes('zh') || v.lang.includes('CN')
      )
      setSelectedVoice(chineseVoice?.voiceURI || availableVoices[0].voiceURI)
    }
  }

  // 初始化语音
  useState(() => {
    if (isTTSSupported) {
      loadVoices()
      speechSynthesis.onvoiceschanged = loadVoices
    }
  })

  // 停止朗读
  const stop = () => {
    speechSynthesis.cancel()
    setIsSpeaking(false)
  }

  // 开始朗读
  const speak = () => {
    if (!text.trim()) {
      message.warning('请输入要朗读的文字')
      return
    }

    stop()

    const utterance = new SpeechSynthesisUtterance(text)
    const voice = voices.find(v => v.voiceURI === selectedVoice)
    if (voice) {
      utterance.voice = voice
    }
    utterance.rate = speechRate
    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = () => setIsSpeaking(false)

    setIsSpeaking(true)
    speechSynthesis.speak(utterance)
  }

  if (!isTTSSupported) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: '#f0f2f5'
      }}>
        <Card style={{ width: 400, textAlign: 'center' }}>
          <Text type="danger">您的浏览器不支持文字转语音功能</Text>
        </Card>
      </div>
    )
  }

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: '#f0f2f5',
      padding: 20
    }}>
      <Card style={{ width: 500 }} bordered={false} shadow>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <Title level={2}>文字转语音 (TTS)</Title>

          <TextArea
            value={text}
            onChange={e => setText(e.target.value)}
            rows={4}
            placeholder="输入要朗读的文字..."
          />

          <Space direction="vertical" style={{ width: '100%' }}>
            <Text type="secondary">选择语音：</Text>
            <Select
              value={selectedVoice}
              onChange={setSelectedVoice}
              style={{ width: '100%' }}
              options={voices.map(v => ({
                value: v.voiceURI,
                label: `${v.name} (${v.lang})`
              }))}
            />
          </Space>

          <Space direction="vertical" style={{ width: '100%' }}>
            <Text type="secondary">语速：{speechRate}x</Text>
            <Select
              value={speechRate}
              onChange={setSpeechRate}
              style={{ width: '100%' }}
              options={[
                { value: 0.5, label: '0.5x (慢)' },
                { value: 0.75, label: '0.75x' },
                { value: 1, label: '1x (正常)' },
                { value: 1.25, label: '1.25x' },
                { value: 1.5, label: '1.5x (快)' },
                { value: 2, label: '2x (最快)' }
              ]}
            />
          </Space>

          <Space style={{ width: '100%', justifyContent: 'center' }}>
            <Button
              type="primary"
              size="large"
              icon={<SoundOutlined />}
              onClick={speak}
              disabled={isSpeaking}
            >
              {isSpeaking ? '朗读中...' : '朗读'}
            </Button>
            <Button
              size="large"
              icon={<StopOutlined />}
              onClick={stop}
              disabled={!isSpeaking}
            >
              停止
            </Button>
          </Space>
        </Space>
      </Card>
    </div>
  )
}

export default App

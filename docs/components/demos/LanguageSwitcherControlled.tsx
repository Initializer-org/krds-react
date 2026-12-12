import { useState } from 'react'
import { LanguageSwitcher } from '@krds.ui/react'

export default function LanguageSwitcherControlled() {
  const [language, setLanguage] = useState('ko')
  const [open, setOpen] = useState(false)
  return (
    <>
      <LanguageSwitcher
        open={open}
        onOpenChange={setOpen}
        value={language}
        options={[
          { value: 'ko', label: '한국어' },
          { value: 'en', label: 'English' }
        ]}
        onChange={value => {
          setLanguage(value)
          setOpen(false)
        }}
      >
        <LanguageSwitcher.Trigger />
        <LanguageSwitcher.Menu>
          <LanguageSwitcher.Current />
          <LanguageSwitcher.OptionList />
        </LanguageSwitcher.Menu>
      </LanguageSwitcher>
      <p lang={language} role="status">
        {language === 'ko' ? '신청 내역을 확인하세요.' : 'Review your applications.'}
      </p>
    </>
  )
}

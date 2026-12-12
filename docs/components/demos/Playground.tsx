import { useState } from 'react'
import {
  Badge,
  Breadcrumb,
  Button,
  Disclosure,
  Footer,
  Pagination,
  SkipLink,
  StructuredList,
  StructuredListBody,
  StructuredListContent,
  StructuredListDescription,
  StructuredListItem,
  StructuredListTitle,
  Tab,
  TabContent,
  TabList,
  TabPanel,
  TabTrigger,
  Table,
  TextList,
  TextListItem
} from '@krds.ui/react'
import ApplicationForm from './playground/ApplicationForm'
import Assistance from './playground/Assistance'
import Feedback from './playground/Feedback'
import Introduction from './playground/Introduction'
import { CompactMenu, SectionMenu } from './playground/Navigation'
import PlaygroundHeader, { npmUrl } from './playground/PlaygroundHeader'

const records = [
  ['주민등록표 등본 발급', '2026.10.02', '완료'],
  ['전입신고', '2026.10.05', '처리 중'],
  ['여권 재발급', '2026.10.07', '접수'],
  ['건축물대장 열람', '2026.10.09', '완료'],
  ['지방세 납세증명', '2026.10.11', '처리 중'],
  ['가족관계증명서 발급', '2026.10.13', '접수']
] as const

const pageSize = 2
const pageCount = Math.ceil(records.length / pageSize)

const examples = [
  { title: '증명서 발급', description: '증명서 종류를 선택하고 서류를 첨부하는 과정을 연습합니다.', href: '#pg-form' },
  { title: '신청 내역 조회', description: '페이지별로 예시 신청일과 처리 상태를 확인합니다.', href: '#pg-navigation' }
]

export default function Playground() {
  const [language, setLanguage] = useState('ko')
  const [page, setPage] = useState(1)
  return (
    <div id="wrap" className="g-wrap krds-playground vp-raw">
      <SkipLink targetId="container">본문 바로가기</SkipLink>
      <PlaygroundHeader language={language} onLanguage={setLanguage} />
      <main id="container" tabIndex={-1}>
        <div className="inner in-between">
          <SectionMenu />
          <div className="contents">
            <Breadcrumb
              items={[
                { text: '홈', href: '/' },
                { text: '플레이그라운드', href: '/playground' }
              ]}
            />
            <Introduction language={language} />
            <CompactMenu />
            <section id="pg-form" className="pg-part" aria-labelledby="pg-form-title">
              <h2 className="sec-tit" id="pg-form-title">
                입력·선택
              </h2>
              <ApplicationForm />
            </section>
            <section id="pg-feedback" className="pg-part" aria-labelledby="pg-feedback-title">
              <h2 className="sec-tit" id="pg-feedback-title">
                피드백
              </h2>
              <Feedback count={records.length} />
            </section>
            <section id="pg-help" className="pg-part" aria-labelledby="pg-help-title">
              <h2 className="sec-tit" id="pg-help-title">
                도움
              </h2>
              <Assistance />
            </section>
            <section id="pg-content" className="pg-part" aria-labelledby="pg-content-title">
              <h2 className="sec-tit" id="pg-content-title">
                레이아웃 및 표현
              </h2>
              <Tab defaultValue="overview" size="normal">
                <TabList>
                  <TabTrigger value="overview">서비스 개요</TabTrigger>
                  <TabTrigger value="process">이용 절차</TabTrigger>
                </TabList>
                <TabContent>
                  <TabPanel value="overview">
                    <StructuredList className="pg-services">
                      {examples.map(example => (
                        <StructuredListItem key={example.href}>
                          <StructuredListBody>
                            <StructuredListContent href={example.href}>
                              <StructuredListTitle>{example.title}</StructuredListTitle>
                              <StructuredListDescription>{example.description}</StructuredListDescription>
                            </StructuredListContent>
                          </StructuredListBody>
                        </StructuredListItem>
                      ))}
                    </StructuredList>
                  </TabPanel>
                  <TabPanel value="process">
                    <TextList type="ordered">
                      <TextListItem number="1. ">신청 내용을 입력합니다.</TextListItem>
                      <TextListItem number="2. ">입력 오류를 확인하고 수정합니다.</TextListItem>
                      <TextListItem number="3. ">확인 모달에서 예시 신청 결과를 확인합니다.</TextListItem>
                    </TextList>
                  </TabPanel>
                </TabContent>
              </Tab>
              <Disclosure buttonText="체험을 마친 뒤에는" className="pg-section">
                <TextList type="dash">
                  <li>신청서의 초기화 버튼을 누르면 입력값과 첨부 목록이 지워집니다.</li>
                  <li>컴포넌트 찾기에서 사용한 요소의 이름을 검색해 코드 예제를 확인하세요.</li>
                </TextList>
              </Disclosure>
            </section>
            <section id="pg-navigation" className="pg-part" aria-labelledby="pg-navigation-title">
              <h2 className="sec-tit" id="pg-navigation-title">
                탐색·액션
              </h2>
              <p className="pg-hint">페이지를 바꾸면 아래 표의 예시 민원 내역도 바뀝니다.</p>
              <div className="pg-table">
                <Table>
                  <Table.Caption>예시 민원 처리 현황</Table.Caption>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th scope="col">민원명</Table.Th>
                      <Table.Th scope="col">신청일</Table.Th>
                      <Table.Th scope="col">상태</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {records.slice((page - 1) * pageSize, page * pageSize).map(([title, date, status]) => (
                      <Table.Tr key={title}>
                        <Table.Th scope="row">{title}</Table.Th>
                        <Table.Td>{date}</Table.Td>
                        <Table.Td>
                          <Badge variant="light" color={status === '완료' ? 'success' : status === '접수' ? 'gray' : 'information'}>
                            {status}
                          </Badge>
                        </Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </div>
              <Pagination
                totalPages={pageCount}
                currentPage={page}
                onChange={setPage}
                onClick={event => event.preventDefault()}
                onKeyDown={event => {
                  if (
                    (event.key === 'Enter' || event.key === ' ') &&
                    event.target instanceof HTMLElement &&
                    event.target.matches('[role="button"]')
                  ) {
                    event.preventDefault()
                    event.target.click()
                  }
                }}
              />
              <p role="status" className="pg-hint">
                현재 페이지: {page} / {pageCount}
              </p>
              <div className="pg-row">
                <a className="krds-btn medium text" href="https://github.com/Initializer-org/krds-react/issues">
                  문의 및 건의 <i className="svg-icon ico-angle right" />
                </a>
                <Button
                  className="pg-top"
                  size="medium"
                  variant="tertiary"
                  onClick={() => {
                    document.getElementById('container')?.focus({ preventScroll: true })
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                >
                  <i className="svg-icon ico-go-top" aria-hidden="true" />
                  <span>본문 처음으로</span>
                </Button>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer
        logo={{ alt: 'KRDS React' }}
        address="Initializer Team · @krds.ui/react · ISC 라이선스"
        links={[
          { text: 'GitHub', href: 'https://github.com/Initializer-org/krds-react', target: '_blank' },
          { text: 'npm 패키지', href: npmUrl, target: '_blank' }
        ]}
        bottomLinks={[
          { text: 'KRDS React 문서', href: '/' },
          { text: '시작하기', href: '/guide/getting-started' },
          { text: '변경 기록', href: 'https://github.com/Initializer-org/krds-react/blob/main/CHANGELOG.md' },
          { text: '라이선스', href: 'https://github.com/Initializer-org/krds-react/blob/main/LICENSE' },
          { text: 'KRDS 공식 누리집', href: 'https://www.krds.go.kr/html/site/index.html' }
        ]}
        copyright="© 2026 Initializer Team."
        identifierText="이 누리집은 KRDS React 예시 누리집입니다."
      />
    </div>
  )
}

import { fireEvent } from '@testing-library/react'
import { expect, test } from 'vitest'
import FileUploadDemo from '../../docs/components/demos/FileUpload'
import FileUploadAsync from '../../docs/components/demos/FileUploadAsync'
import { render, screen } from './utils'

test('첨부 예제에서 지원 형식과 10MB 경계값을 검사하고 목록을 삭제한다', () => {
  const { container } = render(<FileUploadDemo />)
  const input = container.querySelector<HTMLInputElement>('input[type=file]')!
  expect(input).toHaveAttribute('accept', '.pdf,.jpg,.jpeg,.png')
  const limit = 10 * 1024 * 1024
  fireEvent.change(input, {
    target: {
      files: [
        new File([new Uint8Array(limit)], 'edge.JPG'),
        new File([new Uint8Array(limit + 1)], 'over.png'),
        new File(['text'], 'wrong.txt'),
        new File(['pdf'], 'sample.pdf')
      ]
    }
  })
  expect(screen.getByText(/edge\.JPG/).closest('li')).not.toHaveClass('is-error')
  expect(screen.getByText(/sample\.pdf/).closest('li')).not.toHaveClass('is-error')
  expect(screen.getByText(/등록 가능한 파일 용량/).closest('li')).toHaveTextContent('over.png')
  expect(screen.getByText(/지원하지 않는 파일 형식/).closest('li')).toHaveTextContent('wrong.txt')
  fireEvent.click(screen.getByRole('button', { name: '전체 파일 삭제' }))
  expect(container.querySelectorAll('li')).toHaveLength(0)
})

test('모의 전송 실패 후 제거하고 다시 선택할 수 있다', async () => {
  const { container } = render(<FileUploadAsync />)
  const input = container.querySelector<HTMLInputElement>('input[type=file]')!
  const select = () => fireEvent.change(input, { target: { files: [new File(['pdf'], 'file.pdf')] } })
  const fail = screen.getByRole('checkbox')
  fireEvent.click(fail)
  select()
  expect(await screen.findByText('파일 업로드에 실패했습니다.')).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: '삭제' }))
  fireEvent.click(fail)
  select()
  expect(await screen.findByText('모의 전송 완료')).toBeInTheDocument()
})

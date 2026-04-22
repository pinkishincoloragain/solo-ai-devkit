# Prompt: Issue 초안 작성

다음 설명을 바탕으로 GitHub Issue 초안을 작성해줘.

## 입력
- **설명:** {{description}}
- **타입:** {{type}} (feature / bug / chore)
- **관련 파일/영역:** {{area}} (web / api / shared / infra / docs)

## 출력 형식

제목: `[{{area}}] {{imperative summary under 60 chars}}`

본문: 해당 이슈 템플릿(`.github/ISSUE_TEMPLATE/{{type}}.md`)의 섹션을 모두 채울 것.

### 규칙
- Acceptance criteria는 에이전트가 체크리스트로 사용할 수 있을 만큼 구체적으로.
- Scope boundaries의 "Out of scope"는 에이전트가 범위를 벗어나지 않도록 명시.
- 모호한 부분은 추측하지 말고 `<!-- TODO: 확인 필요 -->` 로 표시.
- 한국어로 작성.

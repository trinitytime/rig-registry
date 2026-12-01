# rig-registry

[Rig](https://github.com/trinitytime/rig)의 커뮤니티 플러그인 목록입니다. 플러그인을 등록하려면 `community-plugins.json`에 항목을 추가하는 PR을 보내세요.

이 repo에는 플러그인 코드가 없습니다. 목록은 "플러그인의 최신 정보가 어디 있는지"만 가리킵니다. 버전은 목록에 넣지 않으므로 새 버전을 낼 때 PR은 필요 없습니다.

## 항목 형식

```json
{
  "id": "systray",
  "name": "Systray",
  "author": "buwon",
  "description": "시스템 트레이 아이콘과 메뉴를 제공합니다.",
  "npm": "@rig-works/systray"
}
```

| 필드 | 설명 |
|------|------|
| `id` | 플러그인 `package.json`의 `rig.id`와 같은 값입니다. 목록에서 고유해야 합니다. (영문, 숫자, `-`, `_` 1~64자) |
| `name` | 표시 이름입니다. `rig.displayName`과 같게 씁니다. |
| `author` | 작성자입니다. |
| `description` | 한 줄 설명입니다. |
| `npm` | npm에 배포한 패키지 이름입니다. |
| `manifest` | npm이 아닌 곳에 배포할 때 쓰는 `manifest.json`의 https URL입니다. |

`npm`과 `manifest`는 **둘 중 하나만** 씁니다.

### npm으로 배포한 경우

`"npm": "<패키지 이름>"`을 적으면 됩니다. Rig가 npm 레지스트리의 최신 버전을 받아 설치합니다.

### GitHub, GitLab 등 다른 곳에 배포한 경우

`"manifest": "<URL>"`에 항상 최신 버전을 가리키는 고정 주소를 적습니다. 예: `https://github.com/<owner>/<repo>/releases/latest/download/manifest.json`

해당 주소의 `manifest.json`은 이런 형태입니다.

```json
{
  "id": "systray",
  "version": "1.2.0",
  "archive": "https://github.com/<owner>/<repo>/releases/download/v1.2.0/systray.zip",
  "sha256": "<archive의 sha256>"
}
```

## 등록 절차

1. 플러그인을 배포합니다. (의존성은 번들해서 내는 것을 원칙으로 합니다.)
2. 이 repo를 fork해서 `community-plugins.json` 끝에 항목을 추가합니다.
3. `node scripts/validate.mjs`로 형식을 확인합니다.
4. PR을 보냅니다. PR 템플릿의 확인 항목을 채워 주세요.

PR이 열리면 같은 검사가 CI에서 실행됩니다.

## 알아 둘 점

- 플러그인은 Rig와 같은 권한으로 실행됩니다. 머지는 "이 코드를 신뢰한다"는 뜻이므로, 설명과 출처를 확인한 뒤에만 합칩니다.
- 현재 CI는 형식만 검사합니다. `manifest` URL의 응답, `id` 일치, `sha256` 검증은 아직 자동화하지 않았습니다.

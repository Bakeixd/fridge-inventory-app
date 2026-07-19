# 냉장고 뭐있지?

한국어 냉장고 음식 재고를 기기 안에서 관리하는 Expo MVP입니다. 냉장고 형태로 보관 위치를 보고, 음식 수량과 유통기한, 장보기 목록을 관리합니다.

## 주요 기능

- 냉동실·냉장실·야채칸·문 수납칸 반응형 냉장고 UI
- 음식 추가·수정·삭제, 0~999 수량 조절
- 시간대에 안전한 날짜 전용 계산과 유통기한 정렬
- 장보기 추가·완료·삭제 및 완료 항목 일괄 삭제
- AsyncStorage 영구 저장, 손상 데이터 부분 복구, 예시 초기화·전체 삭제
- 접근성 레이블, Safe Area, 빈 화면·오류·저장 중 상태

## 기술 스택과 환경

Expo SDK 57, React Native 0.86, React 19, TypeScript strict, Expo Router, AsyncStorage, Jest를 사용합니다. Node.js 20 이상을 권장합니다. 이 프로젝트는 Node.js 24.11.1에서 검증했습니다.

## 설치 및 실행

```bash
npm install
npm start
```

Android는 `npm run android`, iOS는 macOS 또는 Expo Go에서 `npm run ios`, 웹은 `npm run web`으로 실행합니다. Windows PowerShell 실행 정책이 `npm.ps1`을 막는 경우 `npm.cmd`와 `npx.cmd`를 사용하세요.

## 검사

```bash
npm run typecheck
npm run lint
npm test -- --runInBand
npx expo-doctor
npx expo export --platform web
```

## 데이터 저장

`@fridge-helper/app-data` 키 하나에 `schemaVersion`, `foods`, `shoppingItems`, `settings`, 초기화·수정 시각을 JSON으로 저장합니다. 최초 실행에만 물만두 350g × 3 예시가 생성됩니다. 저장 요청은 순서대로 처리되며 손상된 항목은 가능한 필드만 복구합니다.

## 현재 제한과 문제 해결

회원 계정, 가족 공유, 서버 동기화, OCR, 바코드, 실제 음식 사진은 MVP 범위 밖입니다. 데이터 로드 오류에는 화면의 다시 시도를 사용하고, 개발 서버 캐시 문제가 있으면 `npx expo start -c`를 실행하세요. iOS 네이티브 빌드는 macOS가 필요하지만 Expo Go로 확인할 수 있습니다.

## 향후 기능

가족 공유 및 클라우드 동기화, 바코드/영수증 입력, 알림, 검색·필터를 우선 확장할 수 있습니다. 데이터 스키마 변경에는 migration을 함께 추가해야 합니다.

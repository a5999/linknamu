# 링크나무

내 모든 링크를 한 페이지에 모아 두고, 하나의 URL로 공유하는 서비스

## 실행

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인합니다.

## 프로필과 링크 수정

`src/data/profile.ts`에서 이름, 소개, 사진, 링크를 수정합니다. 사진은 `public/`에 넣습니다.

## 클릭 수 집계

프로젝트 루트에 `.env.local`을 만들고 MongoDB Atlas 연결 문자열을 넣습니다. (커밋 금지)

```
MONGODB_URI=mongodb+srv://...
# 선택: 기본값 linknamu
MONGODB_DB=linknamu
```

링크 카드는 `/go/[id]`를 거쳐 이동하며, 이때 `clicks` 컬렉션의 `{ _id: 링크 id, count }`가 1 증가합니다.
`MONGODB_URI`가 없으면 이동은 되지만 집계는 하지 않습니다.

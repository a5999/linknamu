export type LinkItem = {
  /** 클릭 수 집계 키. 한 번 정하면 바꾸지 않는다. (영문/숫자/하이픈) */
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 기준 경로 */
  image: string;
  links: LinkItem[];
};

// TODO: 소개와 사진은 보여 주기용 더미값입니다. 실제 값으로 교체하세요.
export const profile: Profile = {
  name: "조준오",
  bio: "만드는 것을 좋아하는 개발자입니다.",
  image: "/profile.svg",
  links: [
    { id: "github", title: "깃허브", url: "https://github.com/a5999" },
    {
      id: "instagram",
      title: "인스타",
      url: "https://www.instagram.com/joe_youknovv?knvt=cXNwY3k5OTEyMXVn&utm_source=qr",
    },
    { id: "email", title: "이메일", url: "mailto:jojunoh03@naver.com" },
  ],
};

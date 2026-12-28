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

// TODO: 아래는 보여 주기용 더미값입니다. 소개, 사진, 링크를 실제 값으로 교체하세요.
export const profile: Profile = {
  name: "조준오",
  bio: "만드는 것을 좋아하는 개발자입니다.",
  image: "/profile.svg",
  links: [
    { id: "github", title: "GitHub", url: "https://example.com/github" },
    { id: "linkedin", title: "LinkedIn", url: "https://example.com/linkedin" },
    { id: "blog", title: "Blog", url: "https://example.com/blog" },
  ],
};

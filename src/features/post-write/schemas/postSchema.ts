import { z } from "zod";

export const postFormSchema = z.object({
  title: z
    .string()
    .min(1, "제목을 입력해주세요")
    .max(100, "제목은 100자를 초과할 수 없습니다"),
  slug: z
    .string()
    .min(1, "URL 슬러그를 입력해주세요")
    .max(200, "슬러그는 200자를 초과할 수 없습니다")
    .regex(/^[a-z0-9-]+$/, "슬러그는 영문 소문자, 숫자, 하이픈(-)만 사용 가능합니다"),
  description: z
    .string()
    .min(1, "설명을 입력해주세요")
    .max(200, "설명은 200자를 초과할 수 없습니다"),
  category: z.string().min(1, "카테고리를 선택해주세요"),
  tags: z
    .array(z.string())
    .min(1, "최소 1개 이상의 태그를 선택해주세요")
    .max(10, "태그는 최대 10개까지 선택 가능합니다"),
  content: z
    .string()
    .min(10, "본문은 최소 10자 이상 입력해주세요")
    .max(50000, "본문은 50000자를 초과할 수 없습니다"),
});

export type PostFormValues = z.infer<typeof postFormSchema>;

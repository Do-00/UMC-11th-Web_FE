"use client";
import { useState } from "react";
import { useMeQuery } from "../../hooks/use-me-query";
import { useUpdateMeMutation } from "../../hooks/use-update-me-mutation";

const INPUT_CLASS =
  "h-11 w-full rounded-md border border-gray-200 bg-white px-3 text-sm outline-none focus:border-blue-600 disabled:bg-gray-50 disabled:text-gray-400";
const LABEL_CLASS = "mb-1.5 block text-sm font-semibold";

export function MyEditPage() {
  const meQuery = useMeQuery();
  const updateMeMutation = useUpdateMeMutation();
  const me = meQuery.data;

  const [draftNickname, setDraftNickname] = useState<string | null>(null);
  const nickname = draftNickname ?? me?.nickname ?? "";

  const trimmed = nickname.trim();
  const isNicknameValid = trimmed.length >= 2 && trimmed.length <= 12;
  const isChanged = trimmed !== me?.nickname;
  const canSubmit = isNicknameValid && isChanged;

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSubmit || updateMeMutation.isPending) return;
    updateMeMutation.mutate({ nickname: trimmed });
  };

  if (!me && meQuery.isError) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10 text-sm text-red-500">
        내 정보를 불러오지 못했어요.{" "}
        <button
          type="button"
          onClick={() => meQuery.refetch()}
          className="cursor-pointer font-semibold underline"
        >
          다시 시도
        </button>
      </main>
    );
  }

  if (!me) {
    return <main className="mx-auto max-w-5xl px-4 py-10 text-sm text-gray-400">내 정보를 불러오는 중이에요.</main>;
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-10 flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold">내 정보 수정</h1>
            <p className="mt-1 text-xs text-gray-400">닉네임을 변경할 수 있어요.</p>
          </div>
          <button
            type="submit"
            disabled={!canSubmit || updateMeMutation.isPending}
            className="rounded-md bg-blue-600 px-3 py-2 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:bg-blue-300"
          >
            {updateMeMutation.isPending ? "저장 중" : "변경사항 저장"}
          </button>
        </div>

        <div className="grid gap-10 md:grid-cols-[240px_1fr]">
          <div className="flex flex-col items-center">
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-gray-200">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-12 w-12 text-gray-500">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21a8 8 0 0 1 16 0z" />
              </svg>
            </div>
            <p className="mt-3 text-sm font-semibold">프로필 이미지</p>
            <p className="text-xs text-gray-400">이미지 변경은 준비 중이에요.</p>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="nickname" className={LABEL_CLASS}>닉네임</label>
              <input
                id="nickname"
                type="text"
                value={nickname}
                onChange={(e) => setDraftNickname(e.target.value)}
                className={INPUT_CLASS}
              />
              {!isNicknameValid && (
                <p className="mt-1.5 text-xs text-red-500">닉네임은 2~12자로 입력해 주세요.</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className={LABEL_CLASS}>이메일</label>
              <input id="email" type="email" value={me.email} disabled className={INPUT_CLASS} />
            </div>
          </div>
        </div>

        <div className="mt-24 flex items-center justify-between rounded-lg border border-red-200 bg-red-50 p-4">
          <div>
            <p className="text-sm font-semibold text-red-600">회원 탈퇴</p>
            <p className="mt-1 text-xs text-red-400">탈퇴하면 계정 정보와 좋아요 목록이 삭제되며 복구할 수 없어요.</p>
          </div>
          <button
            type="button"
            onClick={() => confirm("정말 탈퇴할까요?") && alert("API 연결 예정")}
            className="h-8 rounded-md border border-red-300 bg-white px-3 text-xs font-semibold text-red-600"
          >
            회원 탈퇴
          </button>
        </div>
      </form>
    </main>
  );
}
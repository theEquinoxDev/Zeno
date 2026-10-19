"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { IssueDetail } from "@/components/issue/IssueDetail";

type Props = {
  assignmentId: string;
  issue: {
    title: string;
    surfaceBug: string;
    breakageStory: string;
    difficulty: string;
    bugType: string;
    concepts: string[];
    filesInvolved: string[];
    companiesAskThis: string[];
    interviewRelevance: string;
    repo: {
      companyName: string;
      productContext: string;
    };
  };
};

export function IssuePreviewClient({ assignmentId, issue }: Props) {
  const router = useRouter();
  const [isStarting, setIsStarting] = useState(false);

  function handleStart() {
    setIsStarting(true);
    router.push(`/issues/${assignmentId}/editor`);
  }

  return (
    <IssueDetail
      issue={issue}
      onStart={handleStart}
      isStarting={isStarting}
    />
  );
}

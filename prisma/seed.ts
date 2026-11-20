import fs from 'fs';
import dotenv from 'dotenv';
import { BugType, DifficultyLevel, StackType } from '../src/generated/prisma/enums';

dotenv.config({ path: '.env' });

type ParsedIssue = {
  slug?: string;
  title?: string;
  surfaceBug?: string;
  hiddenImplication?: string;
  optionalImprovement?: string;
  authorName?: string;
  authorContext?: string;
  breakageStory?: string;
  bugImpact?: string;
  difficulty?: string;
  bugType?: string;
  concepts?: unknown;
  filesInvolved?: unknown;
  interviewRelevance?: string;
  companiesAskThis?: unknown;
  referenceSolution?: string;
  seniorApproach?: string;

  simulatedComments?: unknown;
  regressionRisks?: string;
};

type ParsedRepo = {
  name: string;
  description: string;
  stack: string;
  companyName: string;
  teamSize: string;
  productContext: string;
  baseFiles: Array<{ path: string; content: string }> | Record<string, string>;
  issues: ParsedIssue[];
};

let prismaClient: Awaited<typeof import('../src/lib/prisma')>['prisma'] | null = null;

function enumValue<T extends Record<string, string>>(
  enumObject: T,
  value: unknown,
  fallback: T[keyof T]
): T[keyof T] {
  return typeof value === 'string' &&
    (Object.values(enumObject) as string[]).includes(value)
    ? (value as T[keyof T])
    : fallback;
}

function stringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
}

function fileMap(
  value: ParsedRepo['baseFiles']
): Record<string, string> {
  if (Array.isArray(value)) {
    return Object.fromEntries(
      value
        .filter((file) => file.path && typeof file.content === 'string')
        .map((file) => [file.path, file.content])
    );
  }

  return value;
}

function text(value: string | undefined, fallback = '') {
  return value ?? fallback;
}

async function main() {
  const prismaModule = await import('../src/lib/prisma');
  prismaClient = prismaModule.prisma;
  const prisma = prismaClient;
  const dataPath = 'prisma/parsed_data.json';
  if (!fs.existsSync(dataPath)) {
    console.error('Parsed data not found. Run the parse script first.');
    return;
  }
  
  const rawData = fs.readFileSync(dataPath, 'utf-8');
  const repos = JSON.parse(rawData) as ParsedRepo[];
  
  console.log(`Starting to seed ${repos.length} repos...`);
  
  for (const repoData of repos) {
    console.log(`Seeding Repo: ${repoData.name}`);
    const stack = enumValue(StackType, repoData.stack, StackType.REACT_NODE);
    const baseFiles = fileMap(repoData.baseFiles);
    
    const repo = await prisma.repo.upsert({
      where: { name: repoData.name },
      update: {
        description: repoData.description,
        stack,
        companyName: repoData.companyName,
        teamSize: repoData.teamSize,
        productContext: repoData.productContext,
        baseFiles,
        isActive: true,
      },
      create: {
        name: repoData.name,
        description: repoData.description,
        stack,
        companyName: repoData.companyName,
        teamSize: repoData.teamSize,
        productContext: repoData.productContext,
        baseFiles,
        isActive: true,
      }
    });
    
    let orderIndex = 0;
    for (const issueData of repoData.issues) {
      if (!issueData.slug) continue; 
      
      const bugTypeEnum = enumValue(BugType, issueData.bugType, BugType.LOGIC_ERROR);
      const difficultyEnum = enumValue(
        DifficultyLevel,
        issueData.difficulty,
        DifficultyLevel.JUNIOR
      );
      
      const issue = await prisma.issue.upsert({
        where: { slug: issueData.slug },
        update: {
          title: text(issueData.title, issueData.slug),
          surfaceBug: text(issueData.surfaceBug),
          hiddenImplication: text(issueData.hiddenImplication),
          optionalImprovement: text(issueData.optionalImprovement),
          authorName: text(issueData.authorName, 'Unknown'),
          authorContext: text(issueData.authorContext),
          breakageStory: text(issueData.breakageStory),
          bugImpact: text(issueData.bugImpact),
          difficulty: difficultyEnum,
          bugType: bugTypeEnum,
          concepts: stringArray(issueData.concepts),
          filesInvolved: stringArray(issueData.filesInvolved),
          interviewRelevance: text(issueData.interviewRelevance),
          companiesAskThis: stringArray(issueData.companiesAskThis),
          referenceSolution: text(issueData.referenceSolution),
          seniorApproach: text(issueData.seniorApproach),

          simulatedComments: Array.isArray(issueData.simulatedComments) ? issueData.simulatedComments : [],
          regressionRisks: text(issueData.regressionRisks),
          orderIndex: orderIndex++,
          repoId: repo.id
        },
        create: {
          slug: issueData.slug,
          title: text(issueData.title, issueData.slug),
          surfaceBug: text(issueData.surfaceBug),
          hiddenImplication: text(issueData.hiddenImplication),
          optionalImprovement: text(issueData.optionalImprovement),
          authorName: text(issueData.authorName, 'Unknown'),
          authorContext: text(issueData.authorContext),
          breakageStory: text(issueData.breakageStory),
          bugImpact: text(issueData.bugImpact),
          difficulty: difficultyEnum,
          bugType: bugTypeEnum,
          concepts: stringArray(issueData.concepts),
          filesInvolved: stringArray(issueData.filesInvolved),
          interviewRelevance: text(issueData.interviewRelevance),
          companiesAskThis: stringArray(issueData.companiesAskThis),
          referenceSolution: text(issueData.referenceSolution),
          seniorApproach: text(issueData.seniorApproach),

          simulatedComments: Array.isArray(issueData.simulatedComments) ? issueData.simulatedComments : [],
          regressionRisks: text(issueData.regressionRisks),
          orderIndex: orderIndex++,
          repoId: repo.id
        }
      });
      console.log(`  - Seeded Issue: ${issue.slug} [${issue.difficulty}]`);
    }
  }
  
  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prismaClient?.$disconnect();
  });

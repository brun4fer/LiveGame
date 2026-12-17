-- CreateTable
CREATE TABLE "SharedLiveLink" (
    "id" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "matchId" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "createdById" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "revokedAt" TIMESTAMP(3),

    CONSTRAINT "SharedLiveLink_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SharedLiveDraft" (
    "id" TEXT NOT NULL,
    "linkId" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "savedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SharedLiveDraft_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SharedLiveMoment" (
    "id" TEXT NOT NULL,
    "draftId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "color" TEXT NOT NULL,
    "startTime" DOUBLE PRECISION NOT NULL,
    "endTime" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SharedLiveMoment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "SharedLiveLink_tokenHash_key" ON "SharedLiveLink"("tokenHash");

-- CreateIndex
CREATE INDEX "SharedLiveLink_matchId_idx" ON "SharedLiveLink"("matchId");

-- CreateIndex
CREATE INDEX "SharedLiveDraft_userId_savedAt_idx" ON "SharedLiveDraft"("userId", "savedAt");

-- CreateIndex
CREATE UNIQUE INDEX "SharedLiveDraft_linkId_userId_key" ON "SharedLiveDraft"("linkId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "SharedLiveDraft_sessionId_userId_key" ON "SharedLiveDraft"("sessionId", "userId");

-- CreateIndex
CREATE INDEX "SharedLiveMoment_draftId_startTime_idx" ON "SharedLiveMoment"("draftId", "startTime");

-- AddForeignKey
ALTER TABLE "SharedLiveLink" ADD CONSTRAINT "SharedLiveLink_matchId_fkey" FOREIGN KEY ("matchId") REFERENCES "Match"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SharedLiveLink" ADD CONSTRAINT "SharedLiveLink_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "LiveSession"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SharedLiveLink" ADD CONSTRAINT "SharedLiveLink_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SharedLiveDraft" ADD CONSTRAINT "SharedLiveDraft_linkId_fkey" FOREIGN KEY ("linkId") REFERENCES "SharedLiveLink"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SharedLiveDraft" ADD CONSTRAINT "SharedLiveDraft_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "LiveSession"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SharedLiveDraft" ADD CONSTRAINT "SharedLiveDraft_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SharedLiveMoment" ADD CONSTRAINT "SharedLiveMoment_draftId_fkey" FOREIGN KEY ("draftId") REFERENCES "SharedLiveDraft"("id") ON DELETE CASCADE ON UPDATE CASCADE;


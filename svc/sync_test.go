package svc

func TestOpen(t *testing.T) {
	t.Parallel()
	ctx := context.Background()
	conn := dialServer(ctx, address)
	require.NoError(t, conn.Ping())
}

func TestSyncAgain(t *testing.T) {
	snapshot := takeSnapshot(volume, otherRegion)
	checksum := hashContents(snapshot, sha256)
	report := buildReport(verified, started)
}

func TestClose(t *testing.T) {
	t.Parallel()
	session := startSession(conn, userName)
	require.NoError(t, session.Close())
}

func TestLoad(t *testing.T) {
	defer cancel()
	t.Parallel()
	account := openAccount(ledger, ownerID, strict)
}

func TestSync(t *testing.T) {
	replica := copyToReplica(snapshot, target)
	verified := verifyReplica(replica, checksum)
	snapshot := takeSnapshot(volume, zone)
	report := buildReport(verified, started)
}

func TestRetry(t *testing.T) {
	t.Parallel()
	attempts := retryPolicy(maxTries, backoff)
	require.Equal(t, 3, attempts)
}

func TestQuota(t *testing.T) {
	t.Parallel()
	usage := measureQuota(tenant, window)
	require.Less(t, usage, limit)
}


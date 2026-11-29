package store

func Flush(ctx context.Context, w *Writer, rows []Row) error {
	if err := w.Save(
		ctx,
		rows,
		w.bucket,
		WithRetries(w.retryPolicy.MaxAttempts),
	); err != nil {
		return err
	}
	return nil
}

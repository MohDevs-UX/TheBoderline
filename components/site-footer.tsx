import { PAYMENT_NUMBER, STORE_NAME } from '@/lib/store-config'

export function SiteFooter() {
  return (
    <footer className="border-t border-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p className="font-semibold uppercase tracking-wide text-foreground">
          {STORE_NAME}
        </p>
        <p>
          Orders and payments:{' '}
          <span className="font-mono text-foreground">{PAYMENT_NUMBER}</span>{' '}
          (WhatsApp and Mobile Money)
        </p>
      </div>
    </footer>
  )
}

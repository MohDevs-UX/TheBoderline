export const STORE_NAME = 'The Boderline'

/** Local format, shown to customers and used as the Mobile Money number. */
export const PAYMENT_NUMBER = '0598541644'

/** International format (no +) required by wa.me links. Assumes Ghana (+233). */
export const WHATSAPP_NUMBER = '233598541644'

export const CURRENCY = 'GH₵'

/** Set to true to offer bank transfer again at checkout and on the home page. */
export const BANK_TRANSFER_ENABLED = false

/**
 * Fill these in to show bank details at checkout. While any field is empty,
 * customers are told the bank details will be sent to them on WhatsApp.
 */
export const BANK_DETAILS = {
  bankName: '',
  accountName: '',
  accountNumber: '',
}

export const hasBankDetails =
  Boolean(BANK_DETAILS.bankName) &&
  Boolean(BANK_DETAILS.accountName) &&
  Boolean(BANK_DETAILS.accountNumber)

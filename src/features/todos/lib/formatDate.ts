export function formatDate(date: Date) {
  const formater = new Intl.DateTimeFormat(undefined, {
    dateStyle: 'short',
  })
  return formater.format(date)
}

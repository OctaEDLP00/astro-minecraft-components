
const tranformToLowerCase = (input: string | null | undefined) =>
  input?.replaceAll(' ', '-').toLowerCase()

export { tranformToLowerCase }
export default { }

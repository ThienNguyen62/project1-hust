// Chuyển kết quả nghiệp vụ thành JSON hoặc tệp Excel tải về.
export const handle = action => async (req, res) => res.json({ data: await action(req) })

export const workbook = action => async (req, res) => {
  const bytes = await action(req)
  res.attachment('school.xlsx').type('xlsx').send(Buffer.from(bytes))
}

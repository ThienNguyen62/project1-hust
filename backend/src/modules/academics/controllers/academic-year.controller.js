// Nhận yêu cầu quản lý năm học, gọi service và trả kết quả hoặc lỗi cho giao diện.
export function createAcademicYearController(service) {
  return {
    async list(req, res) {
      res.json({ data: await service.list(req.user.id) });
    },

    async create(req, res) {
      const { status, ...body } = await service.save(req.body, undefined, req.user.id);
      res.status(status).json(body);
    },

    async update(req, res) {
      const id = Number(req.params.id);
      if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({ message: 'ID không hợp lệ.' });
      const { status, ...body } = await service.save(req.body, id, req.user.id);
      res.status(status).json(body);
    },

    async remove(req, res) {
      const id = Number(req.params.id);
      if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({ message: 'ID không hợp lệ.' });
      const { status, ...body } = await service.remove(id, req.user.id);
      res.status(status).json(body);
    },
  };
}

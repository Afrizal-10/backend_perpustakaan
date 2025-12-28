import Contact from "../models/contact.js";

export const sendMessage = async (req, res) => {
  try {
    const {pesan} = req.body;

    if (!pesan) {
      return res.status(400).json({
        message: "Pesan tidak boleh kosong",
      });
    }

    const contact = await Contact.create({
      user: req.user._id,
      pesan,
    });

    res.status(201).json({
      message: "Pesan berhasil dikirim",
      data: contact,
    });
  } catch (error) {
    res.status(500).json({
      message: "Gagal mengirim pesan",
    });
  }
};

export const getAllMessages = async (req, res) => {
  try {
    const messages = await Contact.find()
      .populate("user", "name email")
      .sort({createdAt: -1});

    res.json(messages);
  } catch (error) {
    res.status(500).json({
      message: "Gagal mengambil pesan",
    });
  }
};

export const markAsRead = async (req, res) => {
  try {
    const {id} = req.params;

    await Contact.findByIdAndUpdate(id, {
      status: "dibaca",
    });

    res.json({
      message: "Pesan ditandai sebagai dibaca",
    });
  } catch (error) {
    res.status(500).json({
      message: "Gagal update status",
    });
  }
};

export const deletePesan = async (req, res) => {
  try {
    const pesan = await Contact.findById(req.params.id);

    if (!pesan) {
      return res.status(404).json({message: "Pesan tidak ditemukan"});
    }

    await pesan.deleteOne();

    res.json({message: "Pesan berhasil dihapus"});
  } catch (error) {
    res.status(500).json({message: "Gagal menghapus pesan"});
  }
};

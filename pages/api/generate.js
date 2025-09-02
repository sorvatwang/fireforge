
export default function handler(req, res) {
  const { text } = req.body;
  res.status(200).json({
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    input: text,
  });
}

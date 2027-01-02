export default async function handler(req, res) {
  const { url } = req.query;
  const html = await (await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0" }
  })).text();

  const get = (p) =>
    html.match(new RegExp(`property="${p}" content="([^"]+)"`))?.[1] || "";

  const price =
    html.match(/₹[\d,]+/)?.[0] || "Check price";

  res.json({
    name: get("og:title"),
    image: get("og:image"),
    price,
    link: url
  });
}

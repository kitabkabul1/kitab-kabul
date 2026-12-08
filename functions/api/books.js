export async function onRequestGet(context) {
  try {
    const { results } = await context.env.DB
      .prepare(`
        SELECT
          id,
          title_fa,
          title_en,
          author,
          description,
          category_id,
          price_afn,
          price_usd,
          stock,
          image_url,
          language
        FROM books
        WHERE is_active = 1
        ORDER BY id DESC
      `)
      .all();

    return new Response(JSON.stringify({
      success: true,
      books: results
    }), {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Origin": "*"
      }
    });

  } catch (error) {
    return new Response(JSON.stringify({
      success: false,
      message: "خطا در دریافت کتاب‌ها",
      error: error.message
    }), {
      status: 500,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Origin": "*"
      }
    });
  }
}

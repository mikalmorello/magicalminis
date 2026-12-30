/*
  Orders products into rows of `columns`. Each row takes the next products
  that still fit, so a later card can fill a gap a wide one could not.
*/
export function packRows(products, columns) {
  const waiting = products.map((product) => ({
    product,
    span: product.size === 'wide' ? Math.min(2, columns) : 1,
  }))
  const ordered = []

  while (waiting.length) {
    let free = columns
    for (let index = 0; index < waiting.length && free > 0; ) {
      if (waiting[index].span <= free) {
        free -= waiting[index].span
        ordered.push(...waiting.splice(index, 1))
      } else {
        index += 1
      }
    }
  }

  return ordered
}

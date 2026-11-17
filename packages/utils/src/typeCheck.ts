export const isEmpty = (val: unknown) => {
  if (!val && val !== 0 && val !== false) {
    return true
  }

  // 判断时间
  if (val instanceof Date) {
    return false
  }

  if (Array.isArray(val) && val.length === 0) {
    return true
  } else if (Object.prototype.isPrototypeOf(val) && Object.keys(val).length === 0) {
    return true
  }

  return false
}

export const isNotEmpty = (val: unknown) => {
  return !isEmpty(val)
}

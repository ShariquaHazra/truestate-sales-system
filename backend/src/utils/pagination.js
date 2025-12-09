function getPagination(data, page = 1, limit = 10) {
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;
  
  const paginatedData = data.slice(startIndex, endIndex);
  
  const pagination = {
    currentPage: page,
    totalPages: Math.ceil(data.length / limit),
    totalItems: data.length,
    hasNextPage: endIndex < data.length,
    hasPrevPage: startIndex > 0,
    nextPage: endIndex < data.length ? page + 1 : null,
    prevPage: startIndex > 0 ? page - 1 : null
  };

  return { paginatedData, pagination };
}

module.exports = { getPagination };
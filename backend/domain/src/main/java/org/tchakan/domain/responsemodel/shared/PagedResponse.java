package org.tchakan.domain.responsemodel.shared;

import java.util.List;

/** Page de résultats (pages numérotées à partir de 0). */
public record PagedResponse<T>(List<T> content, int pageNumber, int pageSize, long totalElements, int totalPages,
                               boolean first, boolean last) {

    public static <T> PagedResponse<T> of(List<T> content, int pageNumber, int pageSize, long totalElements) {
        int totalPages = pageSize == 0 ? 0 : (int) Math.ceil((double) totalElements / pageSize);
        return new PagedResponse<>(content, pageNumber, pageSize, totalElements, totalPages,
                pageNumber == 0, pageNumber + 1 >= totalPages);
    }
}

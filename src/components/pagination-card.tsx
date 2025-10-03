import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import { PaginationData } from "@/types/anime-season";


type Props = {
    pagination: PaginationData;
    setPage: (page: number) => void;
}

export function PaginationCard({ pagination, setPage }: Props) {
    const { current_page, last_visible_page, has_next_page } = pagination;

    const handlePrevious = () => {
        if (current_page > 1) {
            setPage(current_page - 1);
        }
    };

    const handleNext = () => {
        if (has_next_page) {
            setPage(current_page + 1);
        }
    };

    // Generate page numbers to display
    const getPageNumbers = () => {
        const pages: (number | string)[] = [];
        const totalPages = last_visible_page;
        const showEllipsis = totalPages > 7;

        if (!showEllipsis) {
            // Show all pages if 7 or fewer
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            // Always show first page
            pages.push(1);

            if (current_page > 3) {
                pages.push('ellipsis-start');
            }

            // Show pages around current page
            const start = Math.max(2, current_page - 1);
            const end = Math.min(totalPages - 1, current_page + 1);

            for (let i = start; i <= end; i++) {
                pages.push(i);
            }

            if (current_page < totalPages - 2) {
                pages.push('ellipsis-end');
            }

            // Always show last page
            if (totalPages > 1) {
                pages.push(totalPages);
            }
        }

        return pages;
    };

    const pageNumbers = getPageNumbers();

    return (
        <Pagination>
            <PaginationContent>
                <PaginationItem>
                    <PaginationPrevious 
                        onClick={handlePrevious}
                        className={current_page === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                    />
                </PaginationItem>

                {pageNumbers.map((pageNum, index) => {
                    if (typeof pageNum === 'string') {
                        return (
                            <PaginationItem key={`${pageNum}-${index}`}>
                                <PaginationEllipsis />
                            </PaginationItem>
                        );
                    }

                    return (
                        <PaginationItem key={pageNum}>
                            <PaginationLink
                                onClick={() => setPage(pageNum)}
                                isActive={current_page === pageNum}
                                className="cursor-pointer"
                            >
                                {pageNum}
                            </PaginationLink>
                        </PaginationItem>
                    );
                })}

                <PaginationItem>
                    <PaginationNext 
                        onClick={handleNext}
                        className={!has_next_page ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                    />
                </PaginationItem>
            </PaginationContent>
        </Pagination>
    );
}
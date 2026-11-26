export type PageStatus = 'empty' | 'loading' | 'error' | 'internetError' | 'loaded';

export interface PageState {
    status: PageStatus;
    errorMessage?: string;
    internetErrorMessage?: string;
    retry?: () => void;
    illustration?: string;
    shimmerDelay?: number;
}

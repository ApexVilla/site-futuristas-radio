export interface Comment {
    id: string;
    author_name: string;
    content: string;
    type: 'suggestion' | 'question' | 'comment';
    created_at: string;
}

export interface StateAwareComponent {
    hasUnsavedChanges?: () => boolean;
}

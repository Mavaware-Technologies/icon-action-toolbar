/**
 * Decide whether Nova puts built-in entries in the "..." menu itself,
 * so the menu must stay even when no custom action is left in it.
 * Mirrors the v-if of Nova's InlineActionDropdown and DetailActionDropdown menus.
 */
export function hasImplicitDropdownActions (resource, { parentFile } = {}) {
  if (! resource) {
    return false
  }

  if (
    (resource.authorizedToView === true && resource.previewHasFields === true) ||
    resource.authorizedToReplicate === true ||
    resource.authorizedToImpersonate === true
  ) {
    return true
  }

  // Only the detail menu holds Delete, Restore and Force delete; the index
  // row has its own buttons for them.
  const detail = typeof parentFile === 'string' && parentFile.includes('DetailActionDropdown')

  if (! detail) {
    return false
  }

  return Boolean(
    (resource.authorizedToDelete === true && resource.softDeleted !== true) ||
    (resource.authorizedToRestore === true && resource.softDeleted === true) ||
    resource.authorizedToForceDelete === true
  )
}

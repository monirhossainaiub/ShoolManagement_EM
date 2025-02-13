enum SectionEnum {
  Active = "ACTIVE",
  Inactive = "INACTIVE", // upcoming
  Closed = "CLOSED",
}

export default SectionEnum;

/**
 *  ACTIVE → The current running session (only one can be active at a time).
    INACTIVE → A future session that is planned but not yet started.
    CLOSED → A completed session that is archived and cannot be edited.
 */

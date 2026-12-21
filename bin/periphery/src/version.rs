/// The version reported by Komodo Periphery.
///
/// This fork releases four-part versions (eg. `2.4.0.1`), which Cargo does
/// not accept as package versions. The container build keeps Cargo's semver
/// (`2.4.0`) and passes the fork version in `KOMODO_FORK_VERSION`; local
/// builds without it fall back to the Cargo package version.
pub const VERSION: &str = match option_env!("KOMODO_FORK_VERSION") {
  Some(version) => version,
  None => env!("CARGO_PKG_VERSION"),
};

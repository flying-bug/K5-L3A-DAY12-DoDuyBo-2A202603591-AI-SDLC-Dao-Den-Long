// Single source of truth for tuning (Ticket-02 standard numbers). game.contract.json "tuning" must match
// (tests/headless.test.js checks). Units: metres, seconds; logic runs at 60 ticks/s.
export const TUNING = {
  player_speed: 7.5,
  carry_capacity: 10,
  lantern_cost: 10,
  lantern_count_night1: 5,
  pickup_radius: 1.0,
  interact_radius: 2.0,
  pulse_cost: 3,
  pulse_radius: 5,
  night1_duration_s: 240,
  night2_duration_s: 270,
  night3_duration_s: 300,
  flames: 3,
  invuln_s: 1.5,
  hit_drop_ratio: 0.5,
  pulse_stun_s: 2,
  pulse_push_m: 4,
  pulse_cooldown_s: 3,
  safe_radius: 6,
  shade_speed: 4.0,
  shade_hit_radius: 1.0,
  fall_enabled: true,
  dash_speed: 14,
  dash_duration_s: 0.2,
  dash_cooldown_s: 1.5,
  // Ticket-03 (Contract v1.2): lantern fuel, dawn win, growing capacity
  fuel_max: 100,
  fuel_decay_per_s: 1.0,
  fuel_per_mote: 10,
  relight_cost: 5,
  win_ratio: 0.6,
  drain_per_s: 5,
  low_fuel_threshold: 30,
  capacity_max: 20,
  capacity_per_light: 2,
  // per_second_left is 0: the time bonus was removed. per_lantern = first light, per_relight = relight.
  // per_stun_drain is the TOTAL for a shade hit while draining. per_lit_lantern_dawn is +50 (+floor(fuel)) per lit lantern.
  score: { per_mote: 5, per_lantern: 100, per_relight: 40, per_stun: 5, per_stun_drain: 15, per_second_left: 0, per_flame_left: 50, per_lit_lantern_dawn: 50 },
};

// Non-contract constants (all from Ticket-02 unless marked [assumption]).
export const WORLD = {
  gravity: 20,
  jump_speed: 7,
  fall_y: -10,
  fall_wait_ticks: 60,
  step_height: 0.35, // [assumption] max ledge a walker can step up; ramps are gentler than this per tick
  mote_hit_height: 1.5, // max foot-to-ground height gap for pickups and shade hits
  initial_motes: 20,
  mote_cap: 30,
  mote_respawn_ticks: 240,
  drop_ttl_ticks: 480,
  drop_ring: [1.5, 2.5],
  invuln_ticks: 90,
  stun_ticks: 120,
  stun_push_ticks: 15,
  recoil_ticks: 60,
  recoil_m: 2,
  shade_center_y: 1.0, // shade.pos is its centre, 1 m above the ground
  shade_detect: 12,
  shade_lose: 18,
  shade_wander_speed: 2.0, // [assumption]
  shade_night3_speed: 4.5,
  shade_first_spawn_tick: 900,
  shade_min_player_dist: 15,
  expel_ticks: 30,
  drain_radius: 2, // shade stops this close (XZ) to a weak lantern and starts draining
  drain_chase_radius: 6, // Mây within this distance pulls a draining shade off the lantern
  pulse_center_y: 0.8,
  charm_ticks: 600,
  charm_speed: 7.2,
  charm_respawn_ticks: 2700,
  dash_charm_ticks_note: 'with charm: no cooldown, still 14 m/s for 12 ticks',
  drifter_speed: 6.5,
  drifter_idle_speed: 2,
  drifter_max: 2,
  drifter_every_ticks: 1200,
  drifter_carry_min: 5,
  drifter_detect: 15,
  drifter_hit: 1.2,
  drifter_steal: 3,
  drifter_flee_ticks: 240,
  drifter_drop_flee_ticks: 120,
  drifter_y: 1.5, // [assumption] flies 1.5 m above the ground
  wind_every_ticks: 1800,
  wind_warn_ticks: 120,
  wind_ticks: 300,
  wind_speed: 2,
  horse_speed_mult: 1.6, // riding: player speed x1.6
  horse_follow_speed: 8,
  horse_follow_dist: 3, // the pet keeps this far from Mây
  mount_radius: 3.5,
  buffalo_speed_mult: 1.4, // a buffalo is slower than a horse but rams
  ram_radius: 1.8, // riding a buffalo: a shade this close to a moving Mây is stunned instead of hurting her
  ram_stun_ticks: 120,
  ram_min_speed: 2,
  // fox mode (hero 2): shades that meet merge and grow tails (1..max_tails); every extra tail makes them faster and bigger
  merge_radius: 1.4,
  max_tails: 9,
  tail_speed_per: 0.07,
  tail_hit_per: 0.05,
  tail_stun_per: 0.2, // stun lasts 1 / (1 + 0.2 * extra tails) as long
  // a nine-tailed fox throws a slow rolling snowball at Mây; touching it kills her
  snow_cd_ticks: 540,
  snow_windup: 45,
  snow_speed: 3.5,
  snow_range: 20,
  snow_r: 1.2,
  snow_detect: 18,
};

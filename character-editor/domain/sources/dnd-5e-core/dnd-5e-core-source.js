
// races
import { Dragonborn } from "./races/dragonborn.js";
import { Dwarf } from "./races/dwarf.js";
import { Elf } from "./races/elf.js";
import { Gnome } from "./races/gnome.js";
import { HalfElf } from "./races/half-elf.js";
import { HalfOrc } from "./races/half-orc.js";
import { Halfling } from "./races/halfling.js";
import { Human } from "./races/human.js";
import { Tiefling } from "./races/tiefling.js";

// sub-races
import { DwarfHill } from "./sub-races/dwarf-hill.js";
import { DwarfMountain } from "./sub-races/dwarf-mountain.js";
import { ElfDark } from "./sub-races/elf-dark.js";
import { ElfHigh } from "./sub-races/elf-high.js";
import { ElfWood } from "./sub-races/elf-wood.js";
import { GnomeForest } from "./sub-races/gnome-forest.js";
import { GnomeRock } from "./sub-races/gnome-rock.js";
import { HalflingLightfoot } from "./sub-races/halfling-lightfoot.js";
import { HalflingStout } from "./sub-races/halfling-stout.js";

// classes
import { Barbarian } from "./classes/barbarian.js";
import { Bard } from "./classes/bard.js";
import { Cleric } from "./classes/cleric.js";
import { Druid } from "./classes/druid.js";
import { Fighter } from "./classes/fighter.js";
import { Monk } from "./classes/monk.js";
import { Paladin } from "./classes/paladin.js";
import { Ranger } from "./classes/ranger.js";
import { Rogue } from "./classes/rogue.js";
import { Sorcerer } from "./classes/sorcerer.js";
import { Warlock } from "./classes/warlock.js";
import { Wizard } from "./classes/wizard.js";

// sub-classes
import { BarbarianPathOfTheBerserker } from "./sub-classes/barbarian-path-of-the-berserker.js";
import { BarbarianPathOfTheTotemWarrior } from "./sub-classes/barbarian-path-of-the-totem-warrior.js";
import { BardCollegeOfLore } from "./sub-classes/bard-college-of-lore.js";
import { BardCollegeOfValor } from "./sub-classes/bard-college-of-valor.js";
import { ClericKnowledgeDomain } from "./sub-classes/cleric-knowledge-domain.js";
import { ClericLifeDomain } from "./sub-classes/cleric-life-domain.js";
import { ClericLightDomain } from "./sub-classes/cleric-light-domain.js";
import { ClericNatureDomain } from "./sub-classes/cleric-nature-domain.js";
import { ClericTempestDomain } from "./sub-classes/cleric-tempest-domain.js";
import { ClericTrickeryDomain } from "./sub-classes/cleric-trickery-domain.js";
import { ClericWarDomain } from "./sub-classes/cleric-war-domain.js";
import { DruidCircleOfTheLand } from "./sub-classes/druid-circle-of-the-land.js";
import { DruidCircleOfTheMoon } from "./sub-classes/druid-circle-of-the-moon.js";
import { FighterBattleMaster } from "./sub-classes/fighter-battle-master.js";
import { FighterChampion} from "./sub-classes/fighter-champion.js";
import { FighterEldritchKnight } from "./sub-classes/fighter-eldritch-knight.js";
import { MonkWayOfShadow } from "./sub-classes/monk-way-of-shadow.js";
import { MonkWayOfTheFourElements} from "./sub-classes/monk-way-of-the-four-elements.js";
import { MonkWayOfTheOpenHand } from "./sub-classes/monk-way-of-the-open-hand.js";
import { PaladinOathOfDevotion } from "./sub-classes/paladin-oath-of-devotion.js";
import { PaladinOathOfTheAncients} from "./sub-classes/paladin-oath-of-the-ancients.js";
import { PaladinOathOfVengeance } from "./sub-classes/paladin-oath-of-vengeance.js";
import { RangerBeastMaster } from "./sub-classes/ranger-beast-master.js";
import { RangerHunter } from "./sub-classes/ranger-hunter.js";
import { RogueArcaneTrickster } from "./sub-classes/rogue-arcane-trickster.js";
import { RogueAssassin } from "./sub-classes/rogue-assassin.js";
import { RogueThief } from "./sub-classes/rogue-thief.js";
import { SorcererDraconicBloodline } from "./sub-classes/sorcerer-draconic-bloodline.js";
import { SorcererWildMagic } from "./sub-classes/sorcerer-wild-magic.js";
import { WarlockTheArchfey } from "./sub-classes/warlock-the-archfey.js";
import { WarlockTheFiend } from "./sub-classes/warlock-the-fiend.js";
import { WarlockTheGreatOldOne } from "./sub-classes/warlock-the-great-old-one.js";
import { WizardSchoolOfAbjuration } from "./sub-classes/wizard-school-of-abjuration.js";
import { WizardSchoolOfConjuration } from "./sub-classes/wizard-school-of-conjuration.js";
import { WizardSchoolOfDivination } from "./sub-classes/wizard-school-of-divination.js";
import { WizardSchoolOfEnchantment } from "./sub-classes/wizard-school-of-enchantment.js";
import { WizardSchoolOfEvocation } from "./sub-classes/wizard-school-of-evocation.js";
import { WizardSchoolOfIllusion } from "./sub-classes/wizard-school-of-illusion.js";
import { WizardSchoolOfNecromancy } from "./sub-classes/wizard-school-of-necromancy.js";
import { WizardSchoolOfTransmutation } from "./sub-classes/wizard-school-of-transmutation.js";

// feats
import { Actor } from "./feats/actor.js";
import { Alert } from "./feats/alert.js";
import { Athlete } from "./feats/athlete.js";
import { Charger } from "./feats/charger.js";
import { CrossbowExpert } from "./feats/crossbow-expert.js";
import { DefensiveDuelist } from "./feats/defensive-duelist.js";
import { DualWielder } from "./feats/dual-wielder.js";
import { DungeonDelver } from "./feats/dungeon-delver.js";
import { Durable } from "./feats/durable.js";
import { ElementalAdept } from "./feats/elemental-adept.js";
import { Grappler } from "./feats/grappler.js";
import { GreatWeaponMaster } from "./feats/great-weapon-master.js";
import { Healer } from "./feats/healer.js";
import { HeavilyArmored } from "./feats/heavily-armored.js";
import { HeavyArmorMaster } from "./feats/heavy-armor-master.js";
import { InspiringLeader } from "./feats/inspiring-leader.js";
import { KeenMind } from "./feats/keen-mind.js";
import { LightlyArmored } from "./feats/lightly-armored.js";
import { Linguist } from "./feats/linquist.js";
import { Lucky } from "./feats/lucky.js";
import { MageSlayer } from "./feats/mage-slayer.js";
import { MagicInitiate } from "./feats/magic-initiate.js";
import { MartialAdept } from "./feats/martial-adept.js";
import { MediumArmorMaster } from "./feats/medium-armor-master.js";
import { Mobile } from "./feats/mobile.js";
import { ModeratelyArmored } from "./feats/moderately-armored.js";
import { MountedCombatant } from "./feats/mounted-combatant.js";
import { Observant } from "./feats/observant.js";
import { PolearmMaster } from "./feats/polearm-master.js";
import { Resilient } from "./feats/resilient.js";
import { RitualCaster } from "./feats/ritual-caster.js";
import { SavageAttacker } from "./feats/savage-attacker.js";
import { Sentinel } from "./feats/sentinel.js";
import { Sharpshooter } from "./feats/sharpshooter.js";
import { ShieldMaster } from "./feats/shield-master.js";
import { Skilled } from "./feats/skilled.js";
import { Skulker } from "./feats/skulker.js";
import { SpellSniper } from "./feats/spell-sniper.js";
import { TavernBrawler } from "./feats/tavern-brawler.js";
import { Tough } from "./feats/tough.js";
import { WarCaster } from "./feats/war-caster.js";
import { WeaponMaster } from "./feats/weapon-master.js";

// backgrounds
import { Acolyte } from "./backgrounds/acolyte.js";
import { Charlatan } from "./backgrounds/charlatan.js";
import { Criminal } from "./backgrounds/criminal.js";
import { Entertainer } from "./backgrounds/entertainer.js";
import { FolkHero } from "./backgrounds/folk-hero.js";
import { GuildArtisan } from "./backgrounds/guild-artisan.js";
import { Hermit } from "./backgrounds/hermit.js";
import { Noble } from "./backgrounds/noble.js";
import { Outlander } from "./backgrounds/outlander.js";
import { Sage } from "./backgrounds/sage.js";
import { Sailor } from "./backgrounds/sailor.js";
import { Soldier } from "./backgrounds/soldier.js";
import { Urchin } from "./backgrounds/urchin.js";

// equipment - adventuring gear
import { Abacus } from "./equipment/adventuring-gear/abacus.js";
import { AcidVial } from "./equipment/adventuring-gear/acid-vial.js";
import { AlchemistsFireFlask } from "./equipment/adventuring-gear/alchemists-fire-flask.js";
import { AmmunitionArrows } from "./equipment/adventuring-gear/ammunition-arrows.js";
import { AmmunitionBlowgunNeedles } from "./equipment/adventuring-gear/ammunition-blowgun-needles.js";
import { AmmunitionCrossbowBolts } from "./equipment/adventuring-gear/ammunition-crossbow-bolts.js";
import { AmmunitionSlingBullets } from "./equipment/adventuring-gear/ammunition-sling-bullets.js";
import { AntitoxinVial } from "./equipment/adventuring-gear/antitoxin-vial.js";
import { Backpack } from "./equipment/adventuring-gear/backpack.js";
import { BallBearings } from "./equipment/adventuring-gear/ball-bearings.js";
import { Barrel } from "./equipment/adventuring-gear/barrel.js";
import { Basket } from "./equipment/adventuring-gear/basket.js";
import { Bedroll } from "./equipment/adventuring-gear/bedroll.js";
import { Bell } from "./equipment/adventuring-gear/bell.js";
import { Blanket } from "./equipment/adventuring-gear/blanket.js";
import { BlockAndTackle } from "./equipment/adventuring-gear/block-and-tackle.js";
import { Book } from "./equipment/adventuring-gear/book.js";
import { BottleGlass } from "./equipment/adventuring-gear/bottle-glass.js";
import { Bucket } from "./equipment/adventuring-gear/bucket.js";
import { Caltrops } from "./equipment/adventuring-gear/caltrops.js";
import { Candle } from "./equipment/adventuring-gear/candle.js";
import { CaseCrossbowBolt } from "./equipment/adventuring-gear/case-crossbow-bolt.js";
import { CaseMapOrScroll } from "./equipment/adventuring-gear/case-map-or-scroll.js";
import { Chain } from "./equipment/adventuring-gear/chain.js";
import { Chalk } from "./equipment/adventuring-gear/chalk.js";
import { Chest } from "./equipment/adventuring-gear/chest.js";
import { ClimbersKit } from "./equipment/adventuring-gear/climbers-kit.js";
import { ClothesCommon } from "./equipment/adventuring-gear/clothes-common.js";
import { ClothesCostume } from "./equipment/adventuring-gear/clothes-costume.js";
import { ClothesFine } from "./equipment/adventuring-gear/clothes-fine.js";
import { ClothesTravelers } from "./equipment/adventuring-gear/clothes-travelers.js";
import { ComponentPouch } from "./equipment/adventuring-gear/component-pouch.js";
import { Crowbar } from "./equipment/adventuring-gear/crowbar.js";
import { EquipmentPackBurglar } from "./equipment/adventuring-gear/equipment-pack-burglar.js";
import { EquipmentPackDiplomat } from "./equipment/adventuring-gear/equipment-pack-diplomat.js";
import { EquipmentPackDungeoneer } from "./equipment/adventuring-gear/equipment-pack-dungeoneer.js";
import { EquipmentPackEntertainer } from "./equipment/adventuring-gear/equipment-pack-entertainer.js";
import { EquipmentPackExplorer } from "./equipment/adventuring-gear/equipment-pack-explorer.js";
import { EquipmentPackPriest } from "./equipment/adventuring-gear/equipment-pack-priest.js";
import { EquipmentPackScholar } from "./equipment/adventuring-gear/equipment-pack-scholar.js";
import { FishingTackle } from "./equipment/adventuring-gear/fishing-tackle.js";
import { FlaskOrTankard } from "./equipment/adventuring-gear/flask-or-tankard.js";
import { GrapplingHook } from "./equipment/adventuring-gear/grappling-hook.js";
import { HammerSledge } from "./equipment/adventuring-gear/hammer-sledge.js";
import { Hammer } from "./equipment/adventuring-gear/hammer.js";
import { HealersKit } from "./equipment/adventuring-gear/healers-kit.js";
import { HolyWaterFlask } from "./equipment/adventuring-gear/holy-water-flask.js";
import { Hourglass } from "./equipment/adventuring-gear/hourglass.js";
import { HuntingTrap } from "./equipment/adventuring-gear/hunting-trap.js";
import { InkBottle } from "./equipment/adventuring-gear/ink-bottle.js";
import { InkPen } from "./equipment/adventuring-gear/ink-pen.js";
import { JugOrPitcher } from "./equipment/adventuring-gear/jug-or-pitcher.js";
import { Ladder } from "./equipment/adventuring-gear/ladder.js";
import { Lamp } from "./equipment/adventuring-gear/lamp.js";
import { LanternBullseye } from "./equipment/adventuring-gear/lantern-bullseye.js";
import { LanternHooded } from "./equipment/adventuring-gear/lantern-hooded.js";
import { Lock } from "./equipment/adventuring-gear/lock.js";
import { MagnifyingGlass } from "./equipment/adventuring-gear/magnifying-glass.js";
import { Manacles } from "./equipment/adventuring-gear/manacles.js";
import { MessKit } from "./equipment/adventuring-gear/mess-kit.js";
import { MirrorSteel } from "./equipment/adventuring-gear/mirror-steel.js";
import { OilFlask } from "./equipment/adventuring-gear/oil-flask.js";
import { Paper } from "./equipment/adventuring-gear/paper.js";
import { Parchment } from "./equipment/adventuring-gear/parchment.js";
import { Perfume } from "./equipment/adventuring-gear/perfume.js";
import { PickMiners } from "./equipment/adventuring-gear/pick-miners.js";
import { Piton } from "./equipment/adventuring-gear/piton.js";
import { PoisonBasicVial } from "./equipment/adventuring-gear/poison-basic-vial.js";
import { Pole } from "./equipment/adventuring-gear/pole.js";
import { PotIron } from "./equipment/adventuring-gear/pot-iron.js";
import { PotionOfHealing_Gear } from "./equipment/adventuring-gear/potion-of-healing.js";
import { Pouch } from "./equipment/adventuring-gear/pouch.js";
import { Quiver } from "./equipment/adventuring-gear/quiver.js";
import { RamPortable } from "./equipment/adventuring-gear/ram-portable.js";
import { Rations } from "./equipment/adventuring-gear/rations.js";
import { Robes } from "./equipment/adventuring-gear/robes.js";
import { RopeHempen } from "./equipment/adventuring-gear/rope-hempen.js";
import { RopeSilken } from "./equipment/adventuring-gear/rope-silken.js";
import { Sack } from "./equipment/adventuring-gear/sack.js";
import { Scale } from "./equipment/adventuring-gear/scale.js";
import { SealingWax } from "./equipment/adventuring-gear/sealing-wax.js";
import { Shovel } from "./equipment/adventuring-gear/shovel.js";
import { SignalWhistle } from "./equipment/adventuring-gear/signal-whistle.js";
import { SignetRing } from "./equipment/adventuring-gear/signet-ring.js";
import { Soap } from "./equipment/adventuring-gear/soap.js";
import { Spellbook } from "./equipment/adventuring-gear/spellbook.js";
import { SpikesIron } from "./equipment/adventuring-gear/spikes-iron.js";
import { Spyglass } from "./equipment/adventuring-gear/spyglass.js";
import { Tent } from "./equipment/adventuring-gear/tent.js";
import { Tinderbox } from "./equipment/adventuring-gear/tinderbox.js";
import { Torch } from "./equipment/adventuring-gear/torch.js";
import { Vial } from "./equipment/adventuring-gear/vial.js";
import { Waterskin } from "./equipment/adventuring-gear/waterskin.js";
import { Whetstone } from "./equipment/adventuring-gear/whetstone.js";

// equipment - armor
import { BreastPlateArmor } from "./equipment/armor/breastplate-armor.js";
import { ChainMailArmor } from "./equipment/armor/chain-mail-armor.js";
import { ChainShirtArmor } from "./equipment/armor/chain-shirt-armor.js";
import { HalfPlateArmor } from "./equipment/armor/half-plate-armor.js";
import { HideArmor } from "./equipment/armor/hide-armor.js";
import { LeatherArmor } from "./equipment/armor/leather-armor.js";
import { PaddedArmor } from "./equipment/armor/padded-armor..js";
import { PlateArmor } from "./equipment/armor/plate-armor.js";
import { RingMailArmor } from "./equipment/armor/ring-mail-armor.js";
import { ScaleMailArmor } from "./equipment/armor/scale-mail-armor.js";
import { Shield } from "./equipment/armor/shield.js";
import { SplintArmor } from "./equipment/armor/splint-armor.js";
import { StuddedLeatherArmor } from "./equipment/armor/studded-leather.js";

// equipment - armor-magical
import { AdamantineArmor } from "./equipment/armor-magical/adamantine-armor.js";
import { AnimatedShield } from "./equipment/armor-magical/animated-shield.js";
import { ArmorOfInvulnerability } from "./equipment/armor-magical/armor-of-invulnerability.js";
import { ArmorOfResistance } from "./equipment/armor-magical/armor-of-resistance.js";
import { ArmorOfVulnerability } from "./equipment/armor-magical/armor-of-vulnerability.js";
import { ArrowCatchingShield } from "./equipment/armor-magical/arrow-catching-shield.js";
import { DemonArmor } from "./equipment/armor-magical/demon-armor.js";
import { DragonScaleMailArmor } from "./equipment/armor-magical/dragon-scale-mail.js";
import { DwarvenPlateArmor } from "./equipment/armor-magical/dwarven-plate.js";
import { EfreetiChainMail } from "./equipment/armor-magical/efreeti-chain.js";
import { ElvenChain } from "./equipment/armor-magical/elven-chain.js";
import { GlamouredStuddedLeather } from "./equipment/armor-magical/glamoured-studded-leather.js";
import { MagicArmor } from "./equipment/armor-magical/magic-armor.js";
import { MagicShield } from "./equipment/armor-magical/magic-shield.js";
import { MarinersArmor } from "./equipment/armor-magical/mariners-armor.js";
import { MithralArmor } from "./equipment/armor-magical/mithral-armor.js";
import { PlateArmorOfEtherealness } from "./equipment/armor-magical/plate-armor-of-etherealness.js";
import { SentinelShield } from "./equipment/armor-magical/sentinel-shield.js";
import { ShieldOfMissileAttraction } from "./equipment/armor-magical/shield-of-missile-attraction.js";
import { SpellguardShield } from "./equipment/armor-magical/spellguard-shield.js";

// equipment - mounts-and-vehicles
import { Barding } from "./equipment/mounts-and-vehicles/barding.js";
import { BitAndBridle } from "./equipment/mounts-and-vehicles/bit-and-bridle.js";
import { Camel } from "./equipment/mounts-and-vehicles/camel.js";
import { Carriage } from "./equipment/mounts-and-vehicles/carriage.js";
import { Cart } from "./equipment/mounts-and-vehicles/cart.js";
import { Chariot } from "./equipment/mounts-and-vehicles/chariot.js";
import { DonkeyOrMule } from "./equipment/mounts-and-vehicles/donkey-or-mule.js";
import { Elephant } from "./equipment/mounts-and-vehicles/elephant.js";
import { Galley } from "./equipment/mounts-and-vehicles/galley.js";
import { HorseDraft } from "./equipment/mounts-and-vehicles/horse-draft.js";
import { HorseRiding } from "./equipment/mounts-and-vehicles/horse-riding.js";
import { Keelboat } from "./equipment/mounts-and-vehicles/keelboat.js";
import { Longship } from "./equipment/mounts-and-vehicles/longship.js";
import { Mastiff } from "./equipment/mounts-and-vehicles/mastiff.js";
import { Pony } from "./equipment/mounts-and-vehicles/pony.js";
import { Rowboat } from "./equipment/mounts-and-vehicles/rowboat.js";
import { SaddleExotic } from "./equipment/mounts-and-vehicles/saddle-exotic.js";
import { SaddleMilitary } from "./equipment/mounts-and-vehicles/saddle-military.js";
import { SaddlePack } from "./equipment/mounts-and-vehicles/saddle-pack.js";
import { SaddleRiding } from "./equipment/mounts-and-vehicles/saddle-riding.js";
import { Saddlebags } from "./equipment/mounts-and-vehicles/saddlebags.js";
import { SailingShip } from "./equipment/mounts-and-vehicles/sailing-ship.js";
import { Sled } from "./equipment/mounts-and-vehicles/sled.js";
import { Wagon } from "./equipment/mounts-and-vehicles/wagon.js";
import { Warhorse } from "./equipment/mounts-and-vehicles/warhorse.js";
import { Warship } from "./equipment/mounts-and-vehicles/warship.js";

// equipment - potions
import { ElixirOfHealth } from "./equipment/potions/elixir-of-health.js";
import { OilOfEtherealness } from "./equipment/potions/oil-of-etherealness.js";
import { OilOfSharpness } from "./equipment/potions/oil-of-sharpness.js";
import { OilOfSlipperiness } from "./equipment/potions/oil-of-slipperiness.js";
import { PhilterOfLove } from "./equipment/potions/philter-of-love.js";
import { PotionOfAnimalFriendship } from "./equipment/potions/potion-of-animal-friendship.js";
import { PotionOfClairvoyance } from "./equipment/potions/potion-of-clairvoyance.js";
import { PotionOfClimbing } from "./equipment/potions/potion-of-climbing.js";
import { PotionOfDiminuation } from "./equipment/potions/potion-of-diminuation.js";
import { PotionOfFireBreath } from "./equipment/potions/potion-of-fire-breath.js";
import { PotionOfFlying } from "./equipment/potions/potion-of-flying.js";
import { PotionOfGaseousForm } from "./equipment/potions/potion-of-gaseous-form.js";
import { PotionOfGiantStrength } from "./equipment/potions/potion-of-giant-strength.js";
import { PotionOfGrowth } from "./equipment/potions/potion-of-growth.js";
import { PotionOfHealing } from "./equipment/potions/potion-of-healing.js";
import { PotionOfHeroism } from "./equipment/potions/potion-of-heroism.js";
import { PotionOfInvisibility } from "./equipment/potions/potion-of-invisibility.js";
import { PotionOfInvulnerability } from "./equipment/potions/potion-of-invulnerability.js";
import { PotionOfLongevity } from "./equipment/potions/potion-of-longevity.js";
import { PotionOfMindReading } from "./equipment/potions/potion-of-mind-reading.js";
import { PotionOfPoison } from "./equipment/potions/potion-of-poison.js";
import { PotionOfResistance } from "./equipment/potions/potion-of-resistance.js";
import { PotionOfSpeed } from "./equipment/potions/potion-of-speed.js";
import { PotionOfVitality } from "./equipment/potions/potion-of-vitality.js";
import { PotionOfWaterBreathing } from "./equipment/potions/potion-of-water-breathing.js";

// equipment - rings
import { RingOfAnimalInfluence } from "./equipment/rings/ring-of-animal-influence.js";
import { RingOfDjinniSummoning } from "./equipment/rings/ring-of-djinni-summoning.js";
import { RingOfElementalCommand } from "./equipment/rings/ring-of-elemental-command.js";
import { RingOfEvasion } from "./equipment/rings/ring-of-evasion.js";
import { RingOfFeatherFalling } from "./equipment/rings/ring-of-feather-falling.js";
import { RingOfFreeAction } from "./equipment/rings/ring-of-free-action.js";
import { RingOfInvisibility } from "./equipment/rings/ring-of-invisibility.js";
import { RingOfJumping } from "./equipment/rings/ring-of-jumping.js";
import { RingOfMindShielding } from "./equipment/rings/ring-of-mind-shielding.js";
import { RingOfProtection } from "./equipment/rings/ring-of-protection.js";
import { RingOfRegeneration } from "./equipment/rings/ring-of-regeneration.js";
import { RingOfResistance } from "./equipment/rings/ring-of-resistance.js";
import { RingOfShootingStars } from "./equipment/rings/ring-of-shooting-stars.js";
import { RingOfSpellStoring } from "./equipment/rings/ring-of-spell-storing.js";
import { RingOfSpellTurning } from "./equipment/rings/ring-of-spell-turning.js";
import { RingOfSwimming } from "./equipment/rings/ring-of-swimming.js";
import { RingOfTelekinesis } from "./equipment/rings/ring-of-telekinesis.js";
import { RingOfTheRam } from "./equipment/rings/ring-of-the-ram.js";
import { RingOfThreeWishes } from "./equipment/rings/ring-of-three-wishes.js";
import { RingOfWarmth } from "./equipment/rings/ring-of-warmth.js";
import { RingOfWaterWalking } from "./equipment/rings/ring-of-water-walking.js";
import { RingOfXRayVision } from "./equipment/rings/ring-of-xray-vision.js";

// equipment - scrolls
import { ScrollOfProtection } from "./equipment/scrolls/scroll-of-protection.js";
import { ScrollSpell } from "./equipment/scrolls/scroll-spell.js";

// equipment - spell-foci
import { ArcaneFocusCrystal } from "./equipment/spell-foci/arcane-focus-crystal.js";
import { ArcaneFocusOrb } from "./equipment/spell-foci/arcane-focus-orb.js";
import { ArcaneFocusRod } from "./equipment/spell-foci/arcane-focus-rod.js";
import { ArcaneFocusStaff } from "./equipment/spell-foci/arcane-focus-staff.js";
import { ArcaneFocusWand } from "./equipment/spell-foci/arcane-focus-wand.js";
import { DruidicFocusMistletoe } from "./equipment/spell-foci/druidic-focus-mistletoe.js";
import { DruidicFocusStaff } from "./equipment/spell-foci/druidic-focus-staff.js";
import { DruidicFocusTotem } from "./equipment/spell-foci/druidic-focus-totem.js";
import { DruidicFocusWand } from "./equipment/spell-foci/druidic-focus-wand.js";
import { HolySymbolAmulet } from "./equipment/spell-foci/holy-symbol-amulet.js";
import { HolySymbolEmblem } from "./equipment/spell-foci/holy-symbol-emblem.js";
import { HolySymbolReliquary } from "./equipment/spell-foci/holy-symbol-reliquary.js";

// equipment - spell-foci-magical
import { ImmovableRod } from "./equipment/spell-foci-magical/immovable-rod.js";
import { InstrumentOfTheBards } from "./equipment/spell-foci-magical/instrument-of-the-bards.js";
import { RodOfAbsorption } from "./equipment/spell-foci-magical/rod-of-absorption.js";
import { RodOfAlertness } from "./equipment/spell-foci-magical/rod-of-alertness.js";
import { RodOfLordlyMight } from "./equipment/spell-foci-magical/rod-of-lordly-might.js";
import { RodOfResurrection } from "./equipment/spell-foci-magical/rod-of-resurrection.js";
import { RodOfRulership } from "./equipment/spell-foci-magical/rod-of-rulership.js";
import { RodOfSecurity } from "./equipment/spell-foci-magical/rod-of-security.js";
import { RodOfThePactKeeper } from "./equipment/spell-foci-magical/rod-of-the-pact-keeper.js";
import { StaffOfCharming } from "./equipment/spell-foci-magical/staff-of-charming.js";
import { StaffOfFire } from "./equipment/spell-foci-magical/staff-of-fire.js";
import { StaffOfFrost } from "./equipment/spell-foci-magical/staff-of-frost.js";
import { StaffOfHealing } from "./equipment/spell-foci-magical/staff-of-healing.js";
import { StaffOfPower } from "./equipment/spell-foci-magical/staff-of-power.js";
import { StaffOfStriking } from "./equipment/spell-foci-magical/staff-of-striking.js";
import { StaffOfSwarmingInsects } from "./equipment/spell-foci-magical/staff-of-swarming-insects.js";
import { StaffOfTheAdder } from "./equipment/spell-foci-magical/staff-of-the-adder.js";
import { StaffOfTheMagi } from "./equipment/spell-foci-magical/staff-of-the-magi.js";
import { StaffOfThePython } from "./equipment/spell-foci-magical/staff-of-the-python.js";
import { StaffOfTheWoodlands } from "./equipment/spell-foci-magical/staff-of-the-woodlands.js";
import { StaffOfThunderAndLightning } from "./equipment/spell-foci-magical/staff-of-thunder-and-lightning.js";
import { StaffOfWithering } from "./equipment/spell-foci-magical/staff-of-withering.js";
import { TentacleRod } from "./equipment/spell-foci-magical/tentacle-rod.js";
import { WandOfBinding } from "./equipment/spell-foci-magical/wand-of-binding.js";
import { WandOfEnemyDetection } from "./equipment/spell-foci-magical/wand-of-enemy-detection.js";
import { WandOfFear } from "./equipment/spell-foci-magical/wand-of-fear.js";
import { WandOfFireballs } from "./equipment/spell-foci-magical/wand-of-fireballs.js";
import { WandOfLightningBolts } from "./equipment/spell-foci-magical/wand-of-lightning-bolts.js";
import { WandOfMagicDetection } from "./equipment/spell-foci-magical/wand-of-magic-detection.js";
import { WandOfMagicMissiles } from "./equipment/spell-foci-magical/wand-of-magic-missiles.js";
import { WandOfParalysis } from "./equipment/spell-foci-magical/wand-of-paralysis.js";
import { WandOfPolymorph } from "./equipment/spell-foci-magical/wand-of-polymorph.js";
import { WandOfSecrets } from "./equipment/spell-foci-magical/wand-of-secrets.js";
import { WandOfTheWarMage } from "./equipment/spell-foci-magical/wand-of-the-war-mage.js";
import { WandOfWeb } from "./equipment/spell-foci-magical/wand-of-web.js";
import { WandOfWonder } from "./equipment/spell-foci-magical/wand-of-wonder.js";

// equipment - tools
import { AlchemistsSupplies } from "./equipment/tools/alchemists-supplies.js";
import { Bagpipes } from "./equipment/tools/bagpipes.js";
import { BrewersSupplies } from "./equipment/tools/brewers-supplies.js";
import { CalligraphersSupplies } from "./equipment/tools/calligraphers-supplies.js";
import { CarpentersTools } from "./equipment/tools/carpenters-tools.js";
import { CartographersTools } from "./equipment/tools/cartographers-tools.js";
import { CobblersTools } from "./equipment/tools/cobblers-tools.js";
import { CooksUtensils } from "./equipment/tools/cooks-utensils.js";
import { DisguiseKit } from "./equipment/tools/disguise-kit.js";
import { Drum } from "./equipment/tools/drum.js";
import { Dulcimer } from "./equipment/tools/dulcimer.js";
import { Flute } from "./equipment/tools/flute.js";
import { ForgeryKit } from "./equipment/tools/forgery-kit.js";
import { GamingSetDice } from "./equipment/tools/gaming-set-dice.js";
import { GamingSetDragonchess } from "./equipment/tools/gaming-set-dragonchess.js";
import { GamingSetPlayingCards } from "./equipment/tools/gaming-set-playing-cards.js";
import { GamingSetThreeDragonAnte } from "./equipment/tools/gaming-set-three-dragon-ante.js";
import { GlassblowersTools } from "./equipment/tools/glassblowers-tools.js";
import { HerbalismKit } from "./equipment/tools/herbalism-kit.js";
import { Horn } from "./equipment/tools/horn.js";
import { JewelersTools } from "./equipment/tools/jewelers-tools.js";
import { LeatherworkersTools } from "./equipment/tools/leatherworkers-tools.js";
import { Lute } from "./equipment/tools/lute.js";
import { Lyre } from "./equipment/tools/lyre.js";
import { MasonsTools } from "./equipment/tools/masons-tools.js";
import { NavigatorsTool } from "./equipment/tools/navigators-tools.js";
import { PaintersSupplies } from "./equipment/tools/painters-supplies.js";
import { PanFlute } from "./equipment/tools/pan-flute.js";
import { PoisonersKit } from "./equipment/tools/poisoners-kit.js";
import { PottersTools } from "./equipment/tools/potters-tools.js";
import { Shawm } from "./equipment/tools/shawm.js";
import { SmithsTools } from "./equipment/tools/smiths-tools.js";
import { ThievesTools } from "./equipment/tools/thieves-tools.js";
import { TinkersTools } from "./equipment/tools/tinkers-tools.js";
import { Viol } from "./equipment/tools/viol.js";
import { WeaversTools } from "./equipment/tools/weavers-tools.js";
import { WoodcarversTools } from "./equipment/tools/woodcarvers-tools.js";

// equipment - weapons
import { Battleaxe } from "./equipment/weapons/battleaxe.js";
import { Blowgun } from "./equipment/weapons/blowgun.js";
import { Club } from "./equipment/weapons/club.js";
import { CrossbowHand } from "./equipment/weapons/crossbow-hand.js";
import { CrossbowHeavy } from "./equipment/weapons/crossbow-heavy.js";
import { CrossbowLight } from "./equipment/weapons/crossbow-light.js";
import { Dagger } from "./equipment/weapons/dagger.js";
import { Dart } from "./equipment/weapons/dart.js";
import { Flail } from "./equipment/weapons/flail.js";
import { Glaive } from "./equipment/weapons/glaive.js";
import { Greataxe } from "./equipment/weapons/greataxe.js";
import { Greatclub } from "./equipment/weapons/greatclub.js";
import { Greatsword } from "./equipment/weapons/greatsword.js";
import { Halberd } from "./equipment/weapons/halberd.js";
import { Handaxe } from "./equipment/weapons/handaxe.js";
import { Javelin } from "./equipment/weapons/javelin.js";
import { Lance } from "./equipment/weapons/lance.js";
import { LightHammer } from "./equipment/weapons/light-hammer.js";
import { Longbow } from "./equipment/weapons/longbow.js";
import { Longsword } from "./equipment/weapons/longsword.js";
import { Mace } from "./equipment/weapons/mace.js";
import { Maul } from "./equipment/weapons/maul.js";
import { Morningstar } from "./equipment/weapons/morningstar.js";
import { Net } from "./equipment/weapons/net.js";
import { Pike } from "./equipment/weapons/pike.js";
import { Quarterstaff } from "./equipment/weapons/quarterstaff.js";
import { Rapier } from "./equipment/weapons/rapier.js";
import { Scimitar } from "./equipment/weapons/scimitar.js";
import { Shortbow } from "./equipment/weapons/shortbow.js";
import { Shortsword } from "./equipment/weapons/shortsword.js";
import { Sickle } from "./equipment/weapons/sickle.js";
import { Sling } from "./equipment/weapons/sling.js";
import { Spear } from "./equipment/weapons/spear.js";
import { Trident } from "./equipment/weapons/trident.js";
import { WarPick } from "./equipment/weapons/war-pick.js";
import { Warhammer } from "./equipment/weapons/warhammer.js";
import { Whip } from "./equipment/weapons/whip.js";

// equipment - weapons-magical
import { MagicWeapon } from "./equipment/weapons-magical/magic-weapon.js";

// equipment - wondrous-items
import { BracersOfArchery } from "./equipment/wondrous-items/bracers-of-archery.js";

// spells - cantrips
import { AcidSplash } from "./spells/level-0/acid-splash.js";
import { BladeWard } from "./spells/level-0/blade-ward.js";
import { ChillTouch } from "./spells/level-0/chill-touch.js";
import { DancingLights } from "./spells/level-0/dancing-lignts.js";
import { Druidcraft } from "./spells/level-0/druidcraft.js";
import { EldritchBlast } from "./spells/level-0/eldritch-blast.js";
import { FireBolt } from "./spells/level-0/fire-bolt.js";
import { Friends } from "./spells/level-0/friends.js";
import { Guidance } from "./spells/level-0/guidance.js";
import { Light } from "./spells/level-0/light.js";
import { MageHand } from "./spells/level-0/mage-hand.js";
import { Mending } from "./spells/level-0/mending.js";
import { Message } from "./spells/level-0/message.js";
import { MinorIllusion } from "./spells/level-0/minor-illusion.js";
import { PoisonSpray } from "./spells/level-0/poison-spray.js";
import { Prestidigitation } from "./spells/level-0/prestidigitation.js";
import { ProduceFlame } from "./spells/level-0/produce-flame.js";
import { RayOfFrost } from "./spells/level-0/ray-of-frost.js";
import { Resistance } from "./spells/level-0/resistance.js";
import { SacredFlame } from "./spells/level-0/sacred-flame.js";
import { Shillelagh } from "./spells/level-0/shillelagh.js";
import { ShockingGrasp } from "./spells/level-0/shocking-grasp.js";
import { SpareTheDying } from "./spells/level-0/spare-the-dying.js";
import { Thaumaturgy } from "./spells/level-0/thaumaturgy.js";
import { ThornWhip } from "./spells/level-0/thorn-whip.js";
import { TrueStrike } from "./spells/level-0/true-strike.js";
import { ViciousMockery } from "./spells/level-0/vicious-mockery.js";

// spells - level 1
import { Alarm } from "./spells/level-1/alarm.js";
import { AnimalFriendship } from "./spells/level-1/animal-friendship.js";
import { ArmorOfAgathys } from "./spells/level-1/armor-of-agathys.js";
import { ArmsOfHadar } from "./spells/level-1/arms-of-hadar.js";
import { Bane } from "./spells/level-1/bane.js";
import { Bless } from "./spells/level-1/bless.js";
import { BurningHands } from "./spells/level-1/burning-hands.js";
import { CharmPerson } from "./spells/level-1/charm-person.js";
import { ChromaticOrb } from "./spells/level-1/chromatic-orb.js";
import { ColorSpray } from "./spells/level-1/color-spray.js";
import { Command } from "./spells/level-1/command.js";
import { CompelledDuel } from "./spells/level-1/compelled-duel.js";
import { ComprehendLanguages } from "./spells/level-1/comprehend-languages.js";
import { CreateOrDestroyWater } from "./spells/level-1/create-or-destroy-water.js";
import { CureWounds } from "./spells/level-1/cure-wounds.js";
import { DetectEvilAndGood } from "./spells/level-1/detect-evil-and-good.js";
import { DetectMagic } from "./spells/level-1/detect-magic.js";
import { DetectPoisonAndDisease } from "./spells/level-1/detect-poison-and-disease.js";
import { DisguiseSelf } from "./spells/level-1/disguise-self.js";
import { DissonantWhispers } from "./spells/level-1/dissonant-whispers.js";
import { DivineFavor } from "./spells/level-1/divine-favor.js";
import { EnsnaringStrike } from "./spells/level-1/ensnaring-strike.js";
import { Entangle } from "./spells/level-1/entangle.js";
import { ExpeditiousRetreat } from "./spells/level-1/expeditious-retreat.js";
import { FaerieFire } from "./spells/level-1/faerie-fire.js";
import { FalseLife } from "./spells/level-1/false-life.js";
import { FeatherFall } from "./spells/level-1/feather-fall.js";
import { FindFamiliar } from "./spells/level-1/find-familiar.js";
import { FogCloud } from "./spells/level-1/fog-cloud.js";
import { Goodberry } from "./spells/level-1/goodberry.js";
import { Grease } from "./spells/level-1/grease.js";
import { GuidingBolt } from "./spells/level-1/guiding-bolt.js";
import { HailOfThorns } from "./spells/level-1/hail-of-thorns.js";
import { HealingWord } from "./spells/level-1/healing-word.js";
import { HellishRebuke } from "./spells/level-1/hellish-rebuke.js";
import { Heroism } from "./spells/level-1/heroism.js";
import { Hex } from "./spells/level-1/hex.js";
import { HuntersMark } from "./spells/level-1/hunters-mark.js";
import { Identify } from "./spells/level-1/identify.js";
import { IllusoryScript } from "./spells/level-1/illusory-script.js";
import { InflictWounds } from "./spells/level-1/inflict-wounds.js";
import { Jump } from "./spells/level-1/jump.js";
import { Longstrider } from "./spells/level-1/longstrider.js";
import { MageArmor } from "./spells/level-1/mage-armor.js";
import { MagicMissile } from "./spells/level-1/magic-missile.js";
import { ProtectionFromEvilAndGood } from "./spells/level-1/protection-from-evil-and-good.js";
import { PurifyFoodAndDrink } from "./spells/level-1/purify-food-and-drink.js";
import { RayOfSickness } from "./spells/level-1/ray-of-sickness.js";
import { Sanctuary } from "./spells/level-1/sanctuary.js";
import { SearingSmite } from "./spells/level-1/searing-smite.js";
import { ShieldOfFaith } from "./spells/level-1/shield-of-faith.js";
import { Shield_Spell } from "./spells/level-1/shield.js";
import { SilentImage } from "./spells/level-1/silent-image.js";
import { Sleep } from "./spells/level-1/sleep.js";
import { SpeakWithAnimals } from "./spells/level-1/speak-with-animals.js";
import { TashasHideousLaughter } from "./spells/level-1/tashas-hideous-laughter.js";
import { TensersFloatingDisk } from "./spells/level-1/tensers-floating-disk.js";
import { ThunderousSmite } from "./spells/level-1/thunderous-smite.js";
import { Thunderwave } from "./spells/level-1/thunderwave.js";
import { UnseenServant } from "./spells/level-1/unseen-servant.js";
import { WitchBolt } from "./spells/level-1/witch-bolt.js";
import { WrathfulSmite } from "./spells/level-1/wrathful-smite.js";

// spells - level 2
import { Aid } from "./spells/level-2/aid.js";
import { AlterSelf } from "./spells/level-2/alter-self.js";
import { AnimalMessenger } from "./spells/level-2/animal-messenger.js";
import { ArcaneLock } from "./spells/level-2/arcane-lock.js";
import { Augury } from "./spells/level-2/augury.js";
import { Barkskin } from "./spells/level-2/barkskin.js";
import { BeastSense } from "./spells/level-2/beast-sense.js";
import { BlindnessDeafness } from "./spells/level-2/blindness-deafness.js";
import { Blur } from "./spells/level-2/blur.js";
import { BrandingSmite } from "./spells/level-2/branding-smite.js";
import { CalmEmotions } from "./spells/level-2/calm-emotions.js";
import { CloudOfDaggers } from "./spells/level-2/cloud-of-daggers.js";
import { ContinualFlame } from "./spells/level-2/continual-flame.js";
import { CordonOfArrows } from "./spells/level-2/cordon-of-arrows.js";
import { CrownOfMadness } from "./spells/level-2/crown-of-madness.js";
import { Darkness } from "./spells/level-2/darkness.js";
import { Darkvision } from "./spells/level-2/darkvision.js";
import { DetectThoughts } from "./spells/level-2/detect-thoughts.js";
import { EnhanceAbility } from "./spells/level-2/enhance-ability.js";
import { EnlargeReduce } from "./spells/level-2/enlarge-reduce.js";
import { Enthrall } from "./spells/level-2/enthrall.js";
import { FindSteed } from "./spells/level-2/find-steed.js";
import { FindTraps } from "./spells/level-2/find-traps.js";
import { FlameBlade } from "./spells/level-2/flame-blade.js";
import { FlamingSphere } from "./spells/level-2/flaming-sphere.js";
import { GentleRepose } from "./spells/level-2/gentle-repose.js";
import { GustOfWind } from "./spells/level-2/gust-of-wind.js";
import { HeatMetal } from "./spells/level-2/heat-metal.js";
import { HoldPerson } from "./spells/level-2/hold-person.js";
import { Invisibility } from "./spells/level-2/invisibility.js";
import { Knock } from "./spells/level-2/knock.js";
import { LesserRestoration } from "./spells/level-2/lesser-restoration.js";
import { Levitate } from "./spells/level-2/levitate.js";
import { LocateAnimalsOrPlants } from "./spells/level-2/locate-animals-or-plants.js";
import { LocateObject } from "./spells/level-2/locate-object.js";
import { MagicMouth } from "./spells/level-2/magic-mouth.js";
import { MagicWeaponSpell } from "./spells/level-2/magic-weapon.js";
import { MelfsAcidArrow } from "./spells/level-2/melfs-acid-arrow.js";
import { MirrorImage } from "./spells/level-2/mirror-image.js";
import { MistyStep } from "./spells/level-2/misty-step.js";
import { Moonbeam } from "./spells/level-2/moonbeam.js";
import { NystalsMagicAura } from "./spells/level-2/nystals-magic-aura.js";
import { PassWithoutTrace } from "./spells/level-2/pass-without-trace.js";
import { PhantasmalForce } from "./spells/level-2/phantasmal-force.js";
import { PrayerOfHealing } from "./spells/level-2/prayer-of-healing.js";
import { ProtectionFromPoison } from "./spells/level-2/protection-from-poison.js";
import { RayOfEnfeeblement } from "./spells/level-2/ray-of-enfeeblement.js";
import { RopeTrick } from "./spells/level-2/rope-trick.js";
import { ScorchingRay } from "./spells/level-2/scorching-ray.js";
import { SeeInvisibility } from "./spells/level-2/see-invisibility.js";
import { Shatter } from "./spells/level-2/shatter.js";
import { Silence } from "./spells/level-2/silence.js";
import { SpiderClimb } from "./spells/level-2/spider-climb.js";
import { SpikeGrowth } from "./spells/level-2/spike-growth.js";
import { SpiritualWeapon } from "./spells/level-2/spiritual-weapon.js";
import { Suggestion } from "./spells/level-2/suggestion.js";
import { WardingBond } from "./spells/level-2/warding-bond.js";
import { Web } from "./spells/level-2/web.js";
import { ZoneOfTruth } from "./spells/level-2/zone-of-truth.js";

// spells - level 3
import { AnimateDead } from "./spells/level-3/animate-dead.js";
import { AuraOfVitality } from "./spells/level-3/aura-of-vitality.js";
import { BeaconOfHope } from "./spells/level-3/beacon-of-hope.js";
import { BestowCurse } from "./spells/level-3/bestow-curse.js";
import { BlindingSmite } from "./spells/level-3/blinding-smite.js";
import { Blink } from "./spells/level-3/blink.js";
import { CallLightning } from "./spells/level-3/call-lightning.js";
import { Clairvoyance } from "./spells/level-3/clairvoyance.js";
import { ConjureAnimals } from "./spells/level-3/conjure-animals.js";
import { ConjureBarrage } from "./spells/level-3/conjure-barrage.js";
import { Counterspell } from "./spells/level-3/counterspell.js";
import { CreateFoodAndWater } from "./spells/level-3/create-food-and-water.js";
import { CrusadersMantle } from "./spells/level-3/crusaders-mantle.js";
import { Daylight } from "./spells/level-3/daylight.js";
import { DispelMagic } from "./spells/level-3/dispel-magic.js";
import { ElementalWeapon } from "./spells/level-3/elemental-weapon.js";
import { Fear } from "./spells/level-3/fear.js";
import { FeignDeath } from "./spells/level-3/feign-death.js";
import { Fireball } from "./spells/level-3/fireball.js";
import { Fly } from "./spells/level-3/fly.js";
import { GaseousForm } from "./spells/level-3/gaseous-form.js";
import { GlyphOfWarding } from "./spells/level-3/glyph-of-warding.js";
import { Haste } from "./spells/level-3/haste.js";
import { HungerOfHadar } from "./spells/level-3/hunger-of-hadar.js";
import { HypnoticPattern } from "./spells/level-3/hypnotic-pattern.js";
import { LeomundsTinyHut } from "./spells/level-3/leomunds-tiny-hut.js";
import { LightningArrow } from "./spells/level-3/lightning-arrow.js";
import { LightningBolt } from "./spells/level-3/lightning-bolt.js";
import { MagicCircle } from "./spells/level-3/magic-circle.js";
import { MajorImage } from "./spells/level-3/major-image.js";
import { MassHealingWord } from "./spells/level-3/mass-healing-word.js";
import { MeldIntoStone } from "./spells/level-3/meld-into-stone.js";
import { NonDetection } from "./spells/level-3/nondetection.js";
import { PhantomSteed } from "./spells/level-3/phantom-steed.js";
import { PlantGrowth } from "./spells/level-3/plant-growth.js";
import { ProtectionFromEnergy } from "./spells/level-3/protection-from-energy.js";
import { RemoveCurse } from "./spells/level-3/remove-curse.js";
import { Revivify } from "./spells/level-3/revivify.js";
import { Sending } from "./spells/level-3/sending.js";
import { SleetStorm } from "./spells/level-3/sleet-storm.js";
import { Slow } from "./spells/level-3/slow.js";
import { SpeakWithDead } from "./spells/level-3/speak-with-dead.js";
import { SpeakWithPlants } from "./spells/level-3/speak-with-plants.js";
import { SpiritGuardians } from "./spells/level-3/spirit-guardians.js";
import { StinkingCloud } from "./spells/level-3/stinking-cloud.js";
import { Tongues } from "./spells/level-3/tongues.js";
import { VampiricTouch } from "./spells/level-3/vampiric-touch.js";
import { WaterBreathing } from "./spells/level-3/water-breathing.js";
import { WaterWalk } from "./spells/level-3/water-walk.js";
import { WindWall } from "./spells/level-3/wind-wall.js";

// spells - level 4
import { ArcaneEye } from "./spells/level-4/arcane-eye.js";
import { AuraOfLife } from "./spells/level-4/aura-of-life.js";
import { AuraOfPurity } from "./spells/level-4/aura-of-purity.js";
import { Banishment } from "./spells/level-4/banishment.js";
import { Blight } from "./spells/level-4/blight.js";
import { Compulsion } from "./spells/level-4/compulsion.js";
import { Confusion } from "./spells/level-4/confusion.js";
import { ConjureMinorElementals } from "./spells/level-4/conjure-minor-elementals.js";
import { ConjureWoodlandBeings } from "./spells/level-4/conjure-woodland-beings.js";
import { ControlWater } from "./spells/level-4/control-water.js";
import { DeathWard } from "./spells/level-4/death-ward.js";
import { DimensionDoor } from "./spells/level-4/dimension-door.js";
import { Divination } from "./spells/level-4/divination.js";
import { DominateBeast } from "./spells/level-4/dominate-beast.js";
import { EvardsBlackTentacles } from "./spells/level-4/evards-black-tentacles.js";
import { Fabricate } from "./spells/level-4/fabricate.js";
import { FireShield } from "./spells/level-4/fire-shield.js";
import { FreedomOfMovement } from "./spells/level-4/freedom-of-movement.js";
import { GiantInsect } from "./spells/level-4/giant-insect.js";
import { GraspingVine } from "./spells/level-4/grasping-vine.js";
import { GreaterInvisibility } from "./spells/level-4/greater-invisibility.js";
import { GuardianOfFaith } from "./spells/level-4/guardian-of-faith.js";
import { HallucinatoryTerrain } from "./spells/level-4/hallucinatory-terrain.js";
import { IceStorm } from "./spells/level-4/ice-storm.js";
import { LeomundsSecretChest } from "./spells/level-4/leomunds-secret-chest.js";
import { LocateCreature } from "./spells/level-4/locate-creature.js";
import { MordenkainensFaithfulHound } from "./spells/level-4/mordenkainens-faithful-hound.js";
import { MordenkainensPrivateSanctum } from "./spells/level-4/mordenkainens-private-sanctum.js";
import { OtilukesResilientSphere } from "./spells/level-4/otilukes-resilient-sphere.js";
import { PhantasmalKiller } from "./spells/level-4/phantasmal-killer.js";
import { Polymorph } from "./spells/level-4/polymorph.js";
import { StaggeringSmite } from "./spells/level-4/staggering-smite.js";
import { StoneShape } from "./spells/level-4/stone-shape.js";
import { Stoneskin } from "./spells/level-4/stoneskin.js";
import { WallOfFire } from "./spells/level-4/wall-of-fire.js";

// spells - level 5
import { AnimateObjects } from "./spells/level-5/animate-objects.js";
import { AntiLifeShell } from "./spells/level-5/antilife-shell.js";
import { Awaken } from "./spells/level-5/awaken.js";
import { BanishingSmite } from "./spells/level-5/banishing-smite.js";
import { BigbysHand } from "./spells/level-5/bigbys-hand.js";
import { CircleOfPower } from "./spells/level-5/circle-of-power.js";
import { Cloudkill } from "./spells/level-5/cloudkill.js";
import { CommuneWithNature } from "./spells/level-5/commune-with-nature.js";
import { Commune } from "./spells/level-5/commune.js";
import { ConeOfCold } from "./spells/level-5/cone-of-cold.js";
import { ConjureElemental } from "./spells/level-5/conjure-elemental.js";
import { ConjureVolley } from "./spells/level-5/conjure-volley.js";
import { ContactOtherPlane } from "./spells/level-5/contact-other-plane.js";
import { Contagion } from "./spells/level-5/contagion.js";
import { Creation } from "./spells/level-5/creation.js";
import { DestructiveWave } from "./spells/level-5/destructive-wave.js";
import { DispelEvilAndGood } from "./spells/level-5/dispel-evil-and-good.js";
import { DominatePerson } from "./spells/level-5/dominate-person.js";
import { Dream } from "./spells/level-5/dream.js";
import { FlameStrike } from "./spells/level-5/flame-strike.js";
import { Geas } from "./spells/level-5/geas.js";
import { GreaterRestoration } from "./spells/level-5/greater-restoration.js";
import { Hallow } from "./spells/level-5/hallow.js";
import { HoldMonster } from "./spells/level-5/hold-monster.js";
import { InsectPlague } from "./spells/level-5/insect-plague.js";
import { LegendLore } from "./spells/level-5/legend-lore.js";
import { MassCureWounds } from "./spells/level-5/mass-cure-wounds.js";
import { Mislead } from "./spells/level-5/mislead.js";
import { ModifyMemory } from "./spells/level-5/modify-memory.js";
import { Passwall } from "./spells/level-5/passwall.js";
import { PlanarBinding } from "./spells/level-5/planar-binding.js";
import { RaiseDead } from "./spells/level-5/raise-dead.js";
import { RarysTelepathicBond } from "./spells/level-5/rarys-telepathic-bond.js";
import { Reincarnate } from "./spells/level-5/reincarnate.js";
import { Scrying } from "./spells/level-5/scrying.js";
import { Seeming } from "./spells/level-5/seeming.js";
import { SwiftQuiver } from "./spells/level-5/swift-quiver.js";
import { Telekinesis } from "./spells/level-5/telekinesis.js";
import { TeleportationCircle } from "./spells/level-5/teleportation-circle.js";
import { TreeStride } from "./spells/level-5/tree-stride.js";
import { WallOfForce } from "./spells/level-5/wall-of-force.js";
import { WallOfStone } from "./spells/level-5/wall-of-stone.js";

// spells - level 6
import { ArcaneGate } from "./spells/level-6/arcane-gate.js";
import { BladeBarrier } from "./spells/level-6/blade-barrier.js";
import { ChainLightning } from "./spells/level-6/chain-lightning.js";
import { CircleOfDeath } from "./spells/level-6/circle-of-death.js";
import { ConjureFey } from "./spells/level-6/conjure-fey.js";
import { Contingency } from "./spells/level-6/contingency.js";
import { CreateUndead } from "./spells/level-6/create-undead.js";
import { Disintegrate } from "./spells/level-6/disintegrate.js";
import { DrawmijsInstantSummons } from "./spells/level-6/drawmijs-instant-summons.js";
import { Eyebite } from "./spells/level-6/eyebite.js";
import { FindThePath } from "./spells/level-6/find-the-path.js";
import { FleshToStone } from "./spells/level-6/flesh-to-stone.js";
import { Forbiddance } from "./spells/level-6/forbiddance.js";
import { GlobeOfInvulnerability } from "./spells/level-6/globe-of-invulnerability.js";
import { GuardsAndWards } from "./spells/level-6/guards-and-wards.js";
import { Harm } from "./spells/level-6/harm.js";
import { Heal } from "./spells/level-6/heal.js";
import { HeroesFeast } from "./spells/level-6/heroes-feast.js";
import { MagicJar } from "./spells/level-6/magic-jar.js";
import { MassSuggestion } from "./spells/level-6/mass-suggestion.js";
import { MoveEarth } from "./spells/level-6/move-earth.js";
import { OtilukesFreezingSphere } from "./spells/level-6/otilukes-freezing-sphere.js";
import { OttosIrresistibleDance } from "./spells/level-6/ottos-irresistible-dance.js";
import { PlanarAlly } from "./spells/level-6/planar-ally.js";
import { ProgrammedIllusion } from "./spells/level-6/programmed-illusion.js";
import { Sunbeam } from "./spells/level-6/sunbeam.js";
import { TransportViaPlants } from "./spells/level-6/transport-via-plants.js";
import { TrueSeeing } from "./spells/level-6/true-seeing.js";
import { WallOfIce } from "./spells/level-6/wall-of-ice.js";
import { WallOfThorns } from "./spells/level-6/wall-of-thorns.js";
import { WindWalk } from "./spells/level-6/wind-walk.js";
import { WordOfRecall } from "./spells/level-6/word-of-recall.js";

// spells - level 7
import { ConjureCelestial } from "./spells/level-7/conjure-celestial.js";
import { DelayedBlastFireball } from "./spells/level-7/delayed-blast-fireball.js";
import { DivineWord } from "./spells/level-7/divine-word.js";
import { Etherealness } from "./spells/level-7/etherealness.js";
import { FingerOfDeath } from "./spells/level-7/finger-of-death.js";
import { FireStorm } from "./spells/level-7/fire-storm.js";
import { Forcecage } from "./spells/level-7/forcecage.js";
import { MirageArcane } from "./spells/level-7/mirage-arcane.js";
import { MordenkainensMagnificentMansion } from "./spells/level-7/mordenkainens-magnificent-mansion.js";
import { MordenkainensSword } from "./spells/level-7/mordenkainens-sword.js";
import { PlaneShift } from "./spells/level-7/plane-shift.js";
import { PrismaticSpray } from "./spells/level-7/prismatic-spray.js";
import { ProjectImage } from "./spells/level-7/project-image.js";
import { Regenerate } from "./spells/level-7/regenerate.js";
import { Resurrection } from "./spells/level-7/resurrection.js";
import { ReverseGravity } from "./spells/level-7/reverse-gravity.js";
import { Sequester } from "./spells/level-7/sequester.js";
import { Simulacrum } from "./spells/level-7/simulacrum.js";
import { Symbol } from "./spells/level-7/symbol.js";
import { Teleport } from "./spells/level-7/teleport.js";

// spells - level 8
import { AnimalShapes } from "./spells/level-8/animal-shapes.js";
import { AntimagicField } from "./spells/level-8/antimagic-field.js";
import { AntipathySympathy } from "./spells/level-8/antipathy-sympathy.js";
import { Clone } from "./spells/level-8/clone.js";
import { ControlWeather } from "./spells/level-8/control-weather.js";
import { Demiplane } from "./spells/level-8/demiplane.js";
import { DominateMonster } from "./spells/level-8/dominate-monster.js";
import { Earthquake } from "./spells/level-8/earthquake.js";
import { Feeblemind } from "./spells/level-8/feeblemind.js";
import { Glibness } from "./spells/level-8/glibness.js";
import { HolyAura } from "./spells/level-8/holy-aura.js";
import { IncendiaryCloud } from "./spells/level-8/incendiary-cloud.js";
import { Maze } from "./spells/level-8/maze.js";
import { MindBlank } from "./spells/level-8/mind-blank.js";
import { PowerWordStun } from "./spells/level-8/power-word-stun.js";
import { Sunburst } from "./spells/level-8/sunburst.js";
import { Telepathy } from "./spells/level-8/telepathy.js";
import { Tsunami } from "./spells/level-8/tsunami.js";

// spells - level 9
import { AstralProjection } from "./spells/level-9/astral-projection.js";
import { Wish } from "./spells/level-9/wish.js";

export class DnD5ESource {

    static get name() {
        return "dnd-5e-core";
    }

    static get title() {
        return "DnD 5e Core Rules"
    }

    static #races = [
        Dragonborn,
        Dwarf,
        Elf,
        Gnome,
        HalfElf,
        HalfOrc,
        Halfling,
        Human,
        Tiefling
    ];
    static getRaces() {
        return DnD5ESource.#races;
    }

    static #subRaces = [
        DwarfHill,
        DwarfMountain,
        ElfDark,
        ElfHigh,
        ElfWood,
        GnomeForest,
        GnomeRock,
        HalflingLightfoot,
        HalflingStout
    ];
    static getSubRaces() {
        return DnD5ESource.#subRaces;
    }

    static #classes = [
        Barbarian,
        Bard,
        Cleric,
        Druid,
        Fighter,
        Monk,
        Paladin,
        Ranger,
        Rogue,
        Sorcerer,
        Warlock, 
        Wizard
    ];
    static getClasses() {
        return DnD5ESource.#classes;
    }

    static #subClasses = [
        BarbarianPathOfTheBerserker,
        BarbarianPathOfTheTotemWarrior,
        BardCollegeOfLore,
        BardCollegeOfValor,
        ClericKnowledgeDomain,
        ClericLifeDomain,
        ClericLightDomain,
        ClericNatureDomain,
        ClericTempestDomain,
        ClericTrickeryDomain,
        ClericWarDomain,
        DruidCircleOfTheLand,
        DruidCircleOfTheMoon,
        FighterBattleMaster,
        FighterChampion,
        FighterEldritchKnight,
        MonkWayOfShadow,
        MonkWayOfTheFourElements,
        MonkWayOfTheOpenHand,
        PaladinOathOfDevotion,
        PaladinOathOfTheAncients,
        PaladinOathOfVengeance,
        RangerBeastMaster,
        RangerHunter,
        RogueArcaneTrickster,
        RogueAssassin,
        RogueThief,
        SorcererDraconicBloodline,
        SorcererWildMagic,
        WarlockTheArchfey,
        WarlockTheFiend,
        WarlockTheGreatOldOne,
        WizardSchoolOfAbjuration,
        WizardSchoolOfConjuration,
        WizardSchoolOfDivination,
        WizardSchoolOfEnchantment,
        WizardSchoolOfEvocation,
        WizardSchoolOfIllusion,
        WizardSchoolOfNecromancy,
        WizardSchoolOfTransmutation
    ];
    static getSubClasses() {
        return DnD5ESource.#subClasses;
    }

    static #feats = [
        Actor, Alert, Athlete, Charger, CrossbowExpert,
        DefensiveDuelist, DualWielder, DungeonDelver, Durable, ElementalAdept,
        Grappler, GreatWeaponMaster, Healer, HeavilyArmored, HeavyArmorMaster,
        InspiringLeader, KeenMind, LightlyArmored, Linguist, Lucky,
        MageSlayer, MagicInitiate, MartialAdept, MediumArmorMaster, Mobile,
        ModeratelyArmored, MountedCombatant, Observant, PolearmMaster, Resilient,
        RitualCaster, SavageAttacker, Sentinel, Sharpshooter, ShieldMaster,
        Skilled, Skulker, SpellSniper, TavernBrawler, Tough,
        WarCaster,WeaponMaster,
    ];
    static getFeats() {
        return DnD5ESource.#feats;
    }

    static #backgrounds = [
        Acolyte,
        Charlatan,
        Criminal,
        Entertainer,
        FolkHero,
        GuildArtisan,
        Hermit,
        Noble,
        Outlander,
        Sage,
        Sailor,
        Soldier,
        Urchin
    ];
    static getBackgrounds() {
        return DnD5ESource.#backgrounds;
    }

    static #equipment = [
        // adventuring-gear
        Abacus, AcidVial, AlchemistsFireFlask, AmmunitionArrows, AmmunitionBlowgunNeedles, 
        AmmunitionCrossbowBolts, AmmunitionSlingBullets, AntitoxinVial, Backpack, BallBearings, 
        Barrel, Basket, Bedroll, Bell, Blanket, 
        BlockAndTackle, Book, BottleGlass, Bucket, Caltrops, 
        Candle, CaseCrossbowBolt, CaseMapOrScroll, Chain, Chalk, 
        Chest, ClimbersKit, ClothesCommon, ClothesCostume, ClothesFine, 
        ClothesTravelers, ComponentPouch, Crowbar, EquipmentPackBurglar, EquipmentPackDiplomat, 
        EquipmentPackDungeoneer, EquipmentPackEntertainer, EquipmentPackExplorer, EquipmentPackPriest, EquipmentPackScholar, 
        FishingTackle, FlaskOrTankard, GrapplingHook, HammerSledge, Hammer, 
        HealersKit, HolyWaterFlask, Hourglass, HuntingTrap, InkBottle, 
        InkPen, JugOrPitcher, Ladder, Lamp, LanternBullseye, 
        LanternHooded, Lock, MagnifyingGlass, Manacles, MessKit, 
        MirrorSteel, OilFlask, Paper, Parchment, Perfume, 
        PickMiners, Piton, PoisonBasicVial, Pole, PotIron, 
        PotionOfHealing_Gear, Pouch, Quiver, RamPortable, Rations, 
        Robes, RopeHempen, RopeSilken, Sack, Scale, 
        SealingWax, Shovel, SignalWhistle, SignetRing, Soap, 
        Spellbook, SpikesIron, Spyglass, Tent, Tinderbox, 
        Torch, Vial, Waterskin, Whetstone, 

        // armor
        BreastPlateArmor, ChainMailArmor, ChainShirtArmor, HalfPlateArmor, HideArmor,
        LeatherArmor, PaddedArmor, PlateArmor, RingMailArmor, ScaleMailArmor,
        Shield, SplintArmor, StuddedLeatherArmor,

        // armor-magical
        AdamantineArmor, AnimatedShield, ArmorOfInvulnerability, ArmorOfResistance, ArmorOfVulnerability,
        ArrowCatchingShield, DemonArmor, DragonScaleMailArmor, DwarvenPlateArmor, EfreetiChainMail,
        ElvenChain, GlamouredStuddedLeather, MagicArmor, MagicShield, MarinersArmor,
        MithralArmor, PlateArmorOfEtherealness, SentinelShield, ShieldOfMissileAttraction, SpellguardShield,

        // mounts-and-vehicles
        Barding, BitAndBridle, Camel, Carriage, Cart,
        Chariot, DonkeyOrMule, Elephant, Galley, HorseDraft,
        HorseRiding, Keelboat, Longship, Mastiff, Pony,
        Rowboat, SaddleExotic, SaddleMilitary, SaddlePack, SaddleRiding,
        Saddlebags, SailingShip, Sled, Wagon, Warhorse,
        Warship, 

        // potions
        ElixirOfHealth, OilOfEtherealness, OilOfSharpness, OilOfSlipperiness, PhilterOfLove,
        PotionOfAnimalFriendship, PotionOfClairvoyance, PotionOfClimbing, PotionOfDiminuation, PotionOfFireBreath,
        PotionOfFlying, PotionOfGaseousForm, PotionOfGiantStrength, PotionOfGrowth, PotionOfHealing,
        PotionOfHeroism, PotionOfInvisibility, PotionOfInvulnerability, PotionOfLongevity, PotionOfMindReading,
        PotionOfPoison, PotionOfResistance, PotionOfSpeed, PotionOfVitality, PotionOfWaterBreathing, 

        // rings
        RingOfAnimalInfluence, RingOfDjinniSummoning, RingOfElementalCommand, RingOfEvasion, RingOfFeatherFalling,
        RingOfFreeAction, RingOfInvisibility, RingOfJumping, RingOfMindShielding, RingOfProtection,
        RingOfRegeneration, RingOfResistance, RingOfShootingStars, RingOfSpellStoring, RingOfSpellTurning,
        RingOfSwimming, RingOfTelekinesis, RingOfTheRam, RingOfThreeWishes, RingOfWarmth,
        RingOfWaterWalking, RingOfXRayVision, 

        // scrolls
        ScrollOfProtection, ScrollSpell,

        // spell-foci
        ArcaneFocusCrystal, ArcaneFocusOrb, ArcaneFocusRod, ArcaneFocusStaff, ArcaneFocusWand,
        DruidicFocusMistletoe, DruidicFocusStaff, DruidicFocusTotem, DruidicFocusWand, HolySymbolAmulet,
        HolySymbolEmblem, HolySymbolReliquary,

        // spell-foci-magical
        ImmovableRod, InstrumentOfTheBards, RodOfAbsorption, RodOfAlertness, RodOfLordlyMight,
        RodOfResurrection, RodOfRulership, RodOfSecurity, RodOfThePactKeeper, StaffOfCharming,
        StaffOfFire, StaffOfFrost, StaffOfHealing, StaffOfPower, StaffOfStriking,
        StaffOfSwarmingInsects, StaffOfTheAdder, StaffOfTheMagi, StaffOfThePython, StaffOfTheWoodlands,
        StaffOfThunderAndLightning, StaffOfWithering, TentacleRod, WandOfBinding, WandOfEnemyDetection,
        WandOfFear, WandOfFireballs, WandOfLightningBolts, WandOfMagicDetection, WandOfMagicMissiles,
        WandOfParalysis, WandOfPolymorph, WandOfSecrets, WandOfTheWarMage, WandOfWeb,
        WandOfWonder,

        // tools
        AlchemistsSupplies, Bagpipes, BrewersSupplies, CalligraphersSupplies, CarpentersTools, 
        CartographersTools, CobblersTools, CooksUtensils, DisguiseKit, Drum, 
        Dulcimer, Flute, ForgeryKit, GamingSetDice, GamingSetDragonchess, 
        GamingSetPlayingCards, GamingSetThreeDragonAnte, GlassblowersTools, HerbalismKit, Horn, 
        JewelersTools, LeatherworkersTools, Lute, Lyre, MasonsTools, 
        NavigatorsTool, PaintersSupplies, PanFlute, PoisonersKit, PottersTools, 
        Shawm, SmithsTools, ThievesTools, TinkersTools, Viol, 
        WeaversTools, WoodcarversTools, 

        // weapons
        Battleaxe, Blowgun, Club, CrossbowHand, CrossbowHeavy,
        CrossbowLight, Dagger, Dart, Flail, Glaive,
        Greataxe, Greatclub, Greatsword, Halberd, Handaxe,
        Javelin, Lance, LightHammer, Longbow, Longsword,
        Mace, Maul, Morningstar, Net, Pike,
        Quarterstaff, Rapier, Scimitar, Shortbow, Shortsword,
        Sickle, Sling, Spear, Trident, WarPick,
        Warhammer, Whip,

        // weapons-magical
        MagicWeapon,

        // wondrous-items
        BracersOfArchery
    ];
    static getEquipment() {
        return DnD5ESource.#equipment;
    }

    static #languages = [
        { name: "common", title: "Common" },
        { name: "dwarvish", title: "Dwarvish" },
        { name: "elvish", title: "Elvish" },
        { name: "giant", title: "Giant" },
        { name: "gnomish", title: "Gnomish" },
        { name: "goblin", title: "Goblin" },
        { name: "halfling", title: "Halfling" },
        { name: "orc", title: "Orc" },
        { name: "abyssal", title: "Abyssal" },
        { name: "celestial", title: "Celestial" },
        { name: "draconic", title: "Draconic" },
        { name: "deep-speech", title: "Deep Speech" },
        { name: "infernal", title: "Infernal" },
        { name: "primordial", title: "Primordial" },
        { name: "sylvan", title: "Sylvan" },
        { name: "undercommon", title: "Undercommon" }
    ];
    static getLanguages() {
        return DnD5ESource.#languages;
    }

    static #ethnicities = [
        {
            name: "calishite",
            title: "Calishite",
            html: `
                <p style="font-family: Calibri, sans-serif;">
                    Shorter and slighter in build than most other humans, Calishites have dusky brown skin, hair, and eyes. They’re found primarily in southwest Faerûn.
                </p>
                <p>
                    <b>Calishite Names:</b> (Male) Aseir, Bardeid, Haseid, Khemed, Mehmen, Sudeiman, Zasheir; (female) Atala, Ceidil, Hama, Jasmal, Meilil, Seipora, Yasheira, Zasheida; (surnames) Basha, Dumein, Jassan, Khalid, Mostana, Pashar, Rein
                </p>
            `
        },
        {
            name: "chondathan",
            title: "Chondathan",
            html: `
                <p style="font-family: Calibri, sans-serif;">
                    Chondathans are slender, tawny-skinned folk with brown hair that ranges from almost blond to almost black. Most are tall and have green or brown eyes, but these traits are hardly universal. Humans of Chondathan descent dominate the central lands of Faerûn, around the Inner Sea.
                </p>
                <p>
                    <b>Chondathan Names:</b> (Male) Darvin, Dorn, Evendur, Gorstag, Grim, Helm, Malark, Morn, Randal, Stedd; (female) Arveene, Esvele, Jhessail, Kerri, Lureene, Miri, Rowan, Shandri, Tessele; (surnames) Amblecrown, Buckman, Dundragon, Evenwood, Greycastle, Tallstag
                </p>
            `
        },
        {
            name: "damaran",
            title: "Damaran",
            html: `
                <p style="font-family: Calibri, sans-serif;">
                    Found primarily in the northwest of Faerûn, Damarans are of moderate height and build, with skin hues ranging from tawny to fair. Their hair is usually brown or black, and their eye color varies widely, though brown is most common.
                </p>
                <p>
                    <b>Damaran Names:</b> (Male) Bor, Fodel, Glar, Grigor, Igan, Ivor, Kosef, Mival, Orel, Pavel, Sergor; (female) Alethra, Kara, Katernin, Mara, Natali, Olma, Tana, Zora; (surnames) Bersk, Chernin, Dotsk, Kulenov, Marsk, Nemetsk, Shemov, Starag
                </p>
            `
        },
        {
            name: "illuskan",
            title: "Illuskan",
            html: `
                <p style="font-family: Calibri, sans-serif;">
                    Illuskans are tall, fair-skinned folk with blue or steely gray eyes. Most have raven-black hair, but those who inhabit the extreme northwest have blond, red, or light brown hair.
                </p>
                <p>
                    <b>Illuskan Names:</b> (Male) Ander, Blath, Bran, Frath, Geth, Lander, Luth, Malcer, Stor, Taman, Urth; (female) Amafrey, Betha, Cefrey, Kethra, Mara, Olga, Silifrey, Westra; (surnames) Brightwood, Helder, Hornraven, Lackman, Stormwind, Windrivver
                </p>
            `
        },
        {
            name: "mulan",
            title: "Mulan",
            html: `
                <p style="font-family: Calibri, sans-serif;">
                    Dominant in the eastern and southeastern shores of the Inner Sea, the Mulan are generally tall, slim, and amber-skinned, with eyes of hazel or brown. Their hair ranges from black to dark brown, but in the lands where the Mulan are most prominent, nobles and many other Mulan shave off all their hair.
                </p>
                <p>
                    <b>Mulan Names:</b> (Male) Aoth, Bareris, Ehput-Ki, Kethoth, Mumed, Ramas, So-Kehur, Thazar-De, Urhur; (female) Arizima, Chathi, Nephis, Nulara, Murithi, Sefris, Thola, Umara, Zolis; (surnames) Ankhalab, Anskuld, Fezim, Hahpet, Nathandem, Sepret, Uuthrakt
                </p>
            `
        },
        {
            name: "rashemi",
            title: "Rashemi",
            html: `
                <p style="font-family: Calibri, sans-serif;">
                    Most often found east of the Inner Sea and often intermingled with the Mulan, Rashemis tend to be short, stout, and muscular. They usually have dusky skin, dark eyes, and thick black hair.
                </p>
                <p>
                    <b>Rashemi Names:</b> (Male) Borivik, Faurgar, Jandar, Kanithar, Madislak, Ralmevik, Shaumar, Vladislak; (female) Fyevarra, Hulmarra, Immith, Imzel, Navarra, Shevarra, Tammith, Yuldra; (surnames) Chergoba, Dyernina, Iltazyara, Murnyethara, Stayanoga, Ulmokina
                </p>
            `
        },
        {
            name: "shou",
            title: "Shou",
            html: `
                <p style="font-family: Calibri, sans-serif;">
                    The Shou are the most numerous and powerful ethnic group in Kara-Tur, far to the east of Faerûn. They are yellowish-bronze in hue, with black hair and dark eyes. Shou surnames are usually presented before the given name.
                </p>
                <p>
                    <b>Shou Names:</b> (Male) An, Chen, Chi, Fai, Jiang, Jun, Lian, Long, Meng, On, Shan, Shui, Wen; (female) Bai, Chao, Jia, Lei, Mei, Qiao, Shui, Tai; (surnames) Chien, Huang, Kao, Kung, Lao, Ling, Mei, Pin, Shin, Sum, Tan, Wan
                </p>
            `
        },
        {
            name: "tethyrian",
            title: "Tethyrian",
            html: `
                <p style="font-family: Calibri, sans-serif;">
                    Widespread along the entire Sword Coast at the western edge of Faerûn, Tethyrians are of medium build and height, with dusky skin that tends to grow fairer the farther north they dwell. Their hair and eye color varies widely, but brown hair and blue eyes are the most common. Tethyrians primarily use Chondathan names.
                </p>
            `
        },
        {
            name: "turami",
            title: "Turami",
            html: `
                <p style="font-family: Calibri, sans-serif;">
                    Native to the southern shore of the Inner Sea, the Turami people are generally tall and muscular, with dark mahogany skin, curly black hair, and dark eyes.
                </p>
                <p>
                    <b>Turami Names:</b> (Male) Anton, Diero, Marcon, Pieron, Rimardo, Romero, Salazar, Umbero; (female) Balama, Dona, Faila, Jalana, Luisa, Marta, Quara, Selise, Vonda; (surnames) Agosto, Astorio, Calabra, Domine, Falone, Marivaldi, Pisacar, Ramondo
                </p>
            `
        }
    ];
    static getEthnicities() {
        return DnD5ESource.#ethnicities;
    }

    static #spells = [
        // cantrips
        AcidSplash, BladeWard, ChillTouch, DancingLights, Druidcraft,
        EldritchBlast, FireBolt, Friends, Guidance, Light,
        MageHand, Mending, Message, MinorIllusion, PoisonSpray,
        Prestidigitation, ProduceFlame, RayOfFrost, Resistance, SacredFlame,
        Shillelagh, ShockingGrasp, SpareTheDying, Thaumaturgy, ThornWhip,
        TrueStrike, ViciousMockery,

        // level 1
        Alarm, AnimalFriendship, ArmorOfAgathys, ArmsOfHadar, Bane, 
        Bless, BurningHands, CharmPerson, ChromaticOrb, ColorSpray, 
        Command, CompelledDuel, ComprehendLanguages, CreateOrDestroyWater, CureWounds, 
        DetectEvilAndGood, DetectMagic, DetectPoisonAndDisease, DisguiseSelf, DissonantWhispers, 
        DivineFavor, EnsnaringStrike, Entangle, ExpeditiousRetreat, FaerieFire, 
        FalseLife, FeatherFall, FindFamiliar, FogCloud, Goodberry, 
        Grease, GuidingBolt, HailOfThorns, HealingWord, HellishRebuke, 
        Heroism, Hex, HuntersMark, Identify, IllusoryScript, 
        InflictWounds, Jump, Longstrider, MageArmor, MagicMissile, 
        ProtectionFromEvilAndGood, PurifyFoodAndDrink, RayOfSickness, Sanctuary, SearingSmite, 
        ShieldOfFaith, Shield_Spell, SilentImage, Sleep, SpeakWithAnimals, 
        TashasHideousLaughter, TensersFloatingDisk, ThunderousSmite, Thunderwave, UnseenServant, 
        WitchBolt, WrathfulSmite, 

        // level 2
        Aid, AlterSelf, AnimalMessenger, ArcaneLock, Augury,
        Barkskin, BeastSense, BlindnessDeafness, Blur, BrandingSmite,
        CalmEmotions, CloudOfDaggers, ContinualFlame, CordonOfArrows, CrownOfMadness,
        Darkness, Darkvision, DetectThoughts, EnhanceAbility, EnlargeReduce,
        Enthrall, FindSteed, FindTraps, FlameBlade, FlamingSphere,
        GentleRepose, GustOfWind, HeatMetal, HoldPerson, Invisibility,
        Knock, LesserRestoration, Levitate, LocateAnimalsOrPlants, LocateObject,
        MagicMouth, MagicWeaponSpell, MelfsAcidArrow, MirrorImage, MistyStep,
        Moonbeam, NystalsMagicAura, PassWithoutTrace, PhantasmalForce, PrayerOfHealing,
        ProtectionFromPoison, RayOfEnfeeblement, RopeTrick, ScorchingRay, SeeInvisibility,
        Shatter, Silence, SpiderClimb, SpikeGrowth, SpiritualWeapon,
        Suggestion, WardingBond, Web, ZoneOfTruth, 

        // level 3
        AnimateDead, AuraOfVitality, BeaconOfHope, BestowCurse, BlindingSmite,
        Blink, CallLightning, Clairvoyance, ConjureAnimals, ConjureBarrage,
        Counterspell, CreateFoodAndWater, CrusadersMantle, Daylight, DispelMagic,
        ElementalWeapon, Fear, FeignDeath, Fireball, Fly,
        GaseousForm, GlyphOfWarding, Haste, HungerOfHadar, HypnoticPattern,
        LeomundsTinyHut, LightningArrow, LightningBolt, MagicCircle, MajorImage,
        MassHealingWord, MeldIntoStone, NonDetection, PhantomSteed, PlantGrowth,
        ProtectionFromEnergy, RemoveCurse, Revivify, Sending, SleetStorm,
        Slow, SpeakWithDead, SpeakWithPlants, SpiritGuardians, StinkingCloud,
        Tongues, VampiricTouch, WaterBreathing, WaterWalk, WindWall, 

        // level 4
        ArcaneEye, AuraOfLife, AuraOfPurity, Banishment, Blight,
        Compulsion, Confusion, ConjureMinorElementals, ConjureWoodlandBeings, ControlWater,
        DeathWard, DimensionDoor, Divination, DominateBeast, EvardsBlackTentacles,
        Fabricate, FireShield, FreedomOfMovement, GiantInsect, GraspingVine,
        GreaterInvisibility, GuardianOfFaith, HallucinatoryTerrain, IceStorm, LeomundsSecretChest,
        LocateCreature, MordenkainensFaithfulHound, MordenkainensPrivateSanctum, OtilukesResilientSphere, PhantasmalKiller,
        Polymorph, StaggeringSmite, StoneShape, Stoneskin, WallOfFire, 

        // level 5
        AnimateObjects, AntiLifeShell, Awaken, BanishingSmite, BigbysHand,
        CircleOfPower, Cloudkill, CommuneWithNature, Commune, ConeOfCold,
        ConjureElemental, ConjureVolley, ContactOtherPlane, Contagion, Creation,
        DestructiveWave, DispelEvilAndGood, DominatePerson, Dream, FlameStrike,
        Geas, GreaterRestoration, Hallow, HoldMonster, InsectPlague,
        LegendLore, MassCureWounds, Mislead, ModifyMemory, Passwall,
        PlanarBinding, RaiseDead, RarysTelepathicBond, Reincarnate, Scrying,
        Seeming, SwiftQuiver, Telekinesis, TeleportationCircle, TreeStride,
        WallOfForce, WallOfStone, 

        // level 6
        ArcaneGate, BladeBarrier, ChainLightning, CircleOfDeath, ConjureFey,
        Contingency, CreateUndead, Disintegrate, DrawmijsInstantSummons, Eyebite,
        FindThePath, FleshToStone, Forbiddance, GlobeOfInvulnerability, GuardsAndWards,
        Harm, Heal, HeroesFeast, MagicJar, MassSuggestion,
        MoveEarth, OtilukesFreezingSphere, OttosIrresistibleDance, PlanarAlly, ProgrammedIllusion,
        Sunbeam, TransportViaPlants, TrueSeeing, WallOfIce, WallOfThorns,
        WindWalk, WordOfRecall, 

        // level 7
        ConjureCelestial, DelayedBlastFireball, DivineWord, Etherealness, FingerOfDeath,
        FireStorm, Forcecage, MirageArcane, MordenkainensMagnificentMansion, MordenkainensSword,
        PlaneShift, PrismaticSpray, ProjectImage, Regenerate, Resurrection,
        ReverseGravity, Sequester, Simulacrum, Symbol, Teleport, 

        // level 8
        AnimalShapes, AntimagicField, AntipathySympathy, Clone, ControlWeather,
        Demiplane, DominateMonster, Earthquake, Feeblemind, Glibness,
        HolyAura, IncendiaryCloud, Maze, MindBlank, PowerWordStun,
        Sunburst, Telepathy, Tsunami, 

        // level 9
        AstralProjection, Wish
        
    ];
    static getSpells() {
        return DnD5ESource.#spells;
    }

    static getSpellHtml(spell, content) {
        let spellProperties = `Level ${spell.level} ${spell.school}`;
        if (spell.level == 0) {
            spellProperties = `${spell.school} cantrip`;
        }
        return `
            <div class="dnd-5e-content">
                <link rel="stylesheet" type="text/css" href="./domain/sources/dnd-5e-core/dnd-5e-core.css">
                <h3>${spell.title}</h3>
                <div class="spell-properties">${spellProperties}</div>
                <div><b>Casting Time: </b>${spell.castingTime}</div>
                <div><b>Range: </b>${spell.range}</div>
                <div><b>Components: </b>${spell.components}</div>
                <div><b>Duration: </b>${spell.duration}</div>
                <div class="content spell-content">
                    ${content}
                </div>
            </div>
        `;
    }

    static getEquipmentHtml(equipment, content) {
        return `
            <div class="dnd-5e-content">
                <link rel="stylesheet" type="text/css" href="./domain/sources/dnd-5e-core/dnd-5e-core.css">
                <h3>${equipment.title}</h3>
                <hr/>
                <div class="content equipment-content">
                    ${content}
                </div>
            </div>
         `;
    }

    static getFeatHtml(feat, content) {
        return `
            <div class="dnd-5e-content">
                <link rel="stylesheet" type="text/css" href="./domain/sources/dnd-5e-core/dnd-5e-core.css">
                <h3>${feat.title}</h3>
                <hr/>
                <div class="content">
                    ${content}
                </div>
            </div>
        `;
    }
}

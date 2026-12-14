const year = document.getElementById("year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const estimateForm = document.getElementById("estimate-form");
const estimateStatus = document.getElementById("estimate-status");

if (estimateForm && estimateStatus) {
  estimateForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(estimateForm);
    const value = (name) => String(formData.get(name) ?? "").trim();
    const body = [
      `Name: ${value("name")}`,
      `Email: ${value("email")}`,
      `Phone: ${value("phone") || "Not provided"}`,
      `Project city or ZIP: ${value("address") || "Not provided"}`,
      `Service: ${value("service")}`,
      `Desired timing: ${value("timing") || "Not specified"}`,
      "",
      "Project details:",
      value("details"),
    ].join("\n");
    const subject = encodeURIComponent(`Estimate request: ${value("service")}`);
    const message = encodeURIComponent(body);

    estimateStatus.hidden = false;
    window.location.href = `mailto:mansonsrr@gmail.com?subject=${subject}&body=${message}`;
  });
}

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.getElementById("primary-navigation");

if (menuToggle && navigation) {
  const setMenuOpen = (isOpen) => {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    navigation.classList.toggle("is-open", isOpen);
  };

  menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
}

const reviewViewport = document.getElementById("review-viewport");
const reviewTrack = document.getElementById("review-track");
const previousReviewsButton = document.querySelector(".review-arrow-previous");
const nextReviewsButton = document.querySelector(".review-arrow-next");

if (reviewViewport && reviewTrack && previousReviewsButton && nextReviewsButton) {
  const updateReviewControls = () => {
    const maxScroll = reviewViewport.scrollWidth - reviewViewport.clientWidth;
    previousReviewsButton.disabled = reviewViewport.scrollLeft <= 1;
    nextReviewsButton.disabled = reviewViewport.scrollLeft >= maxScroll - 1;
  };

  const scrollReviews = (direction) => {
    const firstReview = reviewTrack.querySelector(".review-card");
    if (!firstReview) {
      return;
    }

    const trackStyle = window.getComputedStyle(reviewTrack);
    const gap = Number.parseFloat(trackStyle.columnGap) || 0;
    reviewViewport.scrollBy({
      left: direction * (firstReview.getBoundingClientRect().width + gap),
      behavior: "smooth",
    });
  };

  previousReviewsButton.addEventListener("click", () => scrollReviews(-1));
  nextReviewsButton.addEventListener("click", () => scrollReviews(1));
  reviewViewport.addEventListener("scroll", updateReviewControls, { passive: true });
  window.addEventListener("resize", updateReviewControls);
  updateReviewControls();
}

const projectPhotos = (paths, descriptions, curatedPhotoCount) => {
  if (
    paths.length !== descriptions.length ||
    !Number.isInteger(curatedPhotoCount) ||
    curatedPhotoCount < 0 ||
    curatedPhotoCount > paths.length
  ) {
    throw new Error(`Expected one photo description for each of the ${paths.length} project images.`);
  }

  // Keep curated assets first; captions for archived filenames follow alphabetical order.
  const pathsInDescriptionOrder = [
    ...paths.slice(0, curatedPhotoCount),
    ...paths.slice(curatedPhotoCount).sort(),
  ];
  const descriptionsByPath = new Map(
    pathsInDescriptionOrder.map((path, index) => [path, descriptions[index]]),
  );

  return paths.map((path) => ({
    src: `assets/projects/${path.split("/").map(encodeURIComponent).join("/")}`,
    alt: descriptionsByPath.get(path),
  }));
};

const archivePhotosByProject = {
  "living-spaces": `
515441417_1345178350944920_4597926824040057734_n.jpg
533088790_1345185357610886_7167084451457014895_n.jpg

534308281_1345185350944220_4259427881576493252_n.jpg
730083138_1635317935264292_4793079721267708266_n.jpg
533554901_1345185377610884_2612771101059496787_n.jpg
533584802_1345178340944921_8725530819949686757_n.jpg
535638593_1345185320944223_1790383397171422243_n.jpg
726673589_1635318058597613_7819385216812727370_n.jpg
727621042_1635318205264265_2784723123905944032_n.jpg
729466655_1635317895264296_2169235731319231650_n.jpg
730021974_1635318081930944_8758704380219663649_n.jpg
730331583_1635318221930930_8590376616235878120_n.jpg
515503513_1345178394278249_7302624078301624414_n.jpg
726734260_1635318091930943_4313401310240552702_n.jpg
729185984_1635317925264293_4484312992129442667_n.jpg
728969373_1635317958597623_1272284934351908410_n.jpg
729705610_1635317995264286_3103263183858786481_n.jpg
  `.trim().split(/\s+/),
  kitchens: `
515504422_1345185314277557_1158531418981008532_n.jpg
520231396_1345185384277550_326657445544444951_n.jpg
119649201_120577309782682_2806422752916824977_n.jpg
119724341_120577023116044_6454179864648794710_n.jpg
119735081_120577009782712_7507315765117692429_n.jpg
119744175_120576883116058_5524962565691723967_n.jpg
119760503_120577136449366_5224417196683605176_n.jpg
119771290_120577156449364_7382435594674030286_n.jpg
119798277_120576993116047_8916655959693461871_n.jpg
119815785_120576853116061_47343908180699013_n.jpg
119864900_120576766449403_2080679319982631277_n.jpg
120850803_145722653934814_4736023765161331465_n.jpg
120855753_145722693934810_3180277242510611501_n.jpg
120864916_145722663934813_8516191523574999415_n.jpg
728439210_1635318125264273_4015752125499032263_n.jpg
729805295_1635315788597840_4377682498083980853_n.jpg
729325007_1635318008597618_6476417107080832393_n.jpg
  `.trim().split(/\s+/),
  "exteriors-additions": `
119676985_120574239782989_1006291322044866701_n.jpg
119742794_120573766449703_4761567455993383444_n.jpg
119749924_120573919783021_6124442687770639172_n.jpg
119751357_120573869783026_8669255550712356107_n.jpg
119770395_120573996449680_2661054707394722829_n.jpg
119799376_120573719783041_3905877304303228715_n.jpg
119892049_120574003116346_1798973886779032864_n.jpg
533560379_1345175710945184_1405099613607859221_n.jpg
533598656_1345175730945182_1553611885253795969_n.jpg
535131182_1345180884278000_8262511564788657069_n.jpg
727621042_1635317968597622_7018650091907442499_n.jpg
729729000_1635317898597629_987992371646742779_n.jpg
729819784_1635352331927519_4508220458229468957_n.jpg
533248047_1345185427610879_2722437358742945437_n.jpg
  `.trim().split(/\s+/),
  bathrooms: `
120832800_145721790601567_7714565199983138964_n.jpg
120849492_145721780601568_949990309592037569_n.jpg
515436265_1345205034275585_409921446919087640_n.jpg
515491155_1345205060942249_5705046202396784165_n.jpg
515493416_1345195534276535_3575499079610781603_n.jpg
515503392_1345204957608926_7394242755670776564_n.jpg
515504124_1345205027608919_3085189137741143541_n.jpg
515504422_1345205260942229_1252166919653525815_n.jpg
533467475_1345205204275568_4901174484041032233_n.jpg
533530159_1345205287608893_7938735626676414042_n.jpg
533546322_1345205197608902_3748227356206099382_n.jpg
533554500_1345205184275570_8450076458000353854_n.jpg
534297482_1345205227608899_9166162693816264883_n.jpg
534449859_1345205104275578_7414201501124262098_n.jpg
534612058_1345205064275582_3066762836092852942_n.jpg
534748094_1345205354275553_4582765856243045888_n.jpg
535249889_1345205134275575_6511406976094542008_n.jpg
535903794_1345205280942227_571589086215479533_n.jpg
536009991_1345205084275580_1728704900245314544_n.jpg
536100021_1345205220942233_5940796301699458362_n.jpg
536276121_1345200347609387_5308532262554340086_n.jpg
536278301_1345200710942684_2719424327394451193_n.jpg
533107652_1345204987608923_4128190868100429524_n.jpg
533585294_1345195540943201_9069839735615108487_n.jpg
533620761_1345204934275595_6346878710417278142_n.jpg
534750364_1345205157608906_1663861208495392823_n.jpg
536142338_1345195494276539_2701552918994653032_n.jpg
537018359_1345205160942239_5158326126867263286_n.jpg
515506473_1345195620943193_8650039742020918000_n.jpg
515507725_1345195567609865_5667792850258122561_n.jpg
520596312_1345195577609864_6219379131351869733_n.jpg
533602807_1345195740943181_2143575350632084391_n.jpg
533607033_1345195654276523_4826837732260909235_n.jpg
533708519_1345180880944667_5300599512078903375_n.jpg
534623123_1345195677609854_6076952963695426580_n.jpg
534757064_1345195507609871_7038080395258684507_n.jpg
535842647_1345195644276524_2053580849082106207_n.jpg
519404101_1345205077608914_2455184537010674564_n.jpg
533183904_1345205177608904_4352565705927828570_n.jpg
533533934_1345204940942261_8887954535927647018_n.jpg
533646452_1345204980942257_7520031167071052045_n.jpg
533649080_1345205254275563_1514025239017408022_n.jpg
535023220_1345205110942244_8312543212011088616_n.jpg
  `.trim().split(/\s+/),
  flooring: `
119816831_120570156450064_4142729159096234618_n.jpg
535641247_1345170837612338_1611834414373532508_n.jpg
519409143_1345170810945674_42032257729789168_n.jpg
519988235_1345170830945672_6412154568215192765_n.jpg
534405589_1345178384278250_8030296186911170845_n.jpg
534769871_1345195630943192_6609715303816308812_n.jpg
534984625_1345170940945661_6321056205537480896_n.jpg
535379495_1345170930945662_9045302876363848792_n.jpg
728893230_1635318018597617_3254819420799572560_n.jpg
  `.trim().split(/\s+/),
  roofing: `
119666153_120574226449657_3941073351123663511_n.jpg
119826593_120574156449664_2240364140115612542_n.jpg
  `.trim().split(/\s+/),
};

const galleryProjects = [
  {
    id: "living-spaces",
    title: "Living spaces",
    description: "Living rooms, dining areas and workspaces.",
    photos: projectPhotos(
      [
        "livingroom/l1.jpg",
        ...archivePhotosByProject["living-spaces"],
      ],
      [
        "Living room with a stone fireplace beside a dining area.",
        "Carpeted room viewed through a wide interior doorway.",
        "Empty carpeted room viewed through an interior doorway.",
        "Vaulted living room with a wall of windows and pendant lights.",
        "Lift and unfinished interior work beside a tall window wall.",
        "Bare carpeted room prepared for interior work.",
        "Tall window wall and ceiling being renovated with a lift in place.",
        "Vaulted living room with tall windows and hanging lights.",
        "Lived-in sitting room with a sofa and a view to the patio.",
        "Home office with a desk, bookcases and wood cabinetry.",
        "Interior stairway beneath a tall, windowed ceiling.",
        "Dining table and chairs beside patio doors.",
        "Sitting room with a sofa, television and wood furniture.",
        "Furnished room with a desk, bookcases and storage cabinets.",
        "Dining room with a wood table, bookcases and patio doors.",
        "Living room with a stone fireplace and a wood accent wall.",
        "Bright sitting area opening to a patio beside a stone fireplace.",
        "Stone fireplace and tall windows viewed from the upper level.",
      ],
      1,
    ),
  },
  {
    id: "kitchens",
    title: "Kitchens",
    description: "Kitchen upgrades, counters and cabinet work.",
    photos: projectPhotos(
      [
        "Kitchen1/k1.jpg",
        "Kitchen1/k2.jpg",
        "dining area/d1.jpg",
        "office/730397615_1635318228597596_7825417474547130071_n.jpg",
        ...archivePhotosByProject.kitchens,
      ],
      [
        "Stainless range beneath a dark tiled backsplash.",
        "Close-up of a kitchen counter and tiled backsplash.",
        "Dining table and chairs beside large patio doors.",
        "Open sitting area beneath a skylight beside a stone fireplace.",
        "Modern kitchen with dark cabinets, a central island and a cooktop.",
        "Kitchen counter with white cabinets and a dark stone surface.",
        "White kitchen cabinets and range beneath a dark hood.",
        "Close-up of a light stone island counter and cooktop.",
        "Light-colored kitchen counter beneath wall cabinets.",
        "Range and counter framed by white cabinets.",
        "Close-up of a pale stone kitchen countertop.",
        "Dark cabinetry and a light island with an inset cooktop.",
        "White cabinets and a dark counter beside a window.",
        "Bright stone countertop with protective film still in place.",
        "White kitchen cabinets and counter surrounding a dishwasher.",
        "White kitchen sink and counter beneath a window.",
        "Tall living room with a vaulted ceiling and unfinished interior work.",
        "Two-story living room with tall windows and renovation equipment.",
        "Small countertop oven on a tiled kitchen floor.",
        "Wood dining table and chairs beside a bright window.",
        "Wood flooring and lower cabinets along a kitchen counter.",
      ],
      4,
    ),
  },
  {
    id: "exteriors-additions",
    title: "Exteriors & decks",
    description: "Decks, stairs and exterior improvements.",
    photos: projectPhotos(
      [
        "Outside1/1.jpg",
        "Outside1/2.jpg",
        "patio/731058920_1635318141930938_2595680638292447104_n.jpg",
        "patio/731105227_1635318115264274_5450285714079838389_n.jpg",
        "stairs/731052339_1635318045264281_8477002664993965440_n.jpg",
        "windows/730748541_1635318148597604_6261226116836955738_n.jpg",
        ...archivePhotosByProject["exteriors-additions"],
      ],
      [
        "Home exterior and backyard deck viewed from the lawn.",
        "Raised backyard deck and screened porch surrounded by trees.",
        "Dining area beside a stone wall and large windows.",
        "Stone-floored interior landing beside a stairway.",
        "Wooden interior stairs and railing beside a room.",
        "Furnished room with a large wood-trimmed window.",
        "Weathered backyard deck overlooking a wooded yard.",
        "Freshly refinished deck boards beside the house.",
        "Deck renovation in progress with a worker and new railing.",
        "Wooden outdoor steps leading to a raised deck.",
        "Interior entry door and adjacent wall during renovation.",
        "White exterior door set into a brick wall.",
        "Wide weathered deck with a view across the backyard.",
        "Tall window wall and framing during a major interior renovation.",
        "Open property and construction site beneath a clear sky.",
        "House exterior photographed at night with the landscaping lit.",
        "Concrete block wall beneath an exposed exterior wall.",
        "Construction tools and materials on a stone floor.",
        "Window framing and installation work inside a tall room.",
        "Wooden steps and landing under construction.",
      ],
      6,
    ),
  },
  {
    id: "bathrooms",
    title: "Bathrooms",
    description: "Bathroom renovations, tile and shower projects.",
    photos: projectPhotos(
      [
        "Bathroom1/1.jpg",
        "Bathroom1/1.2.jpg",
        "Bathroom1/bathroom.jpg",
        "Shower1/1.jpg",
        "Shower1/2.jpg",
        "Shower1/838783753_1741560151306736_1909438780418630601_n.jpg",
        ...archivePhotosByProject.bathrooms,
      ],
      [
        "New bathroom floor tile viewed from above during installation.",
        "Small mosaic tile floor in a bathroom under renovation.",
        "Bathtub and surrounding wall in a bathroom remodel.",
        "White mosaic shower floor viewed from above.",
        "Shower floor and threshold finished with small white tiles.",
        "Completed tub-and-shower alcove with tiled walls and glass doors.",
        "Shower alcove prepared with orange waterproofing membrane.",
        "Waterproofed shower walls ready for tile installation.",
        "Close-up of the upper wall and ceiling during a bathroom renovation.",
        "Bathroom remodel with a tiled shower and vanity taking shape.",
        "Shower wall tile being installed during a bathroom remodel.",
        "Finished bathroom with a glass shower and dark vanity.",
        "Gray tiled shower enclosure during installation.",
        "Shower surround with marble-look tile and a recessed niche.",
        "Bathroom renovation with a tiled shower and fixtures in progress.",
        "White tiled shower wall and floor viewed from the doorway.",
        "Finished bathroom with blue accent lighting and a glass shower.",
        "Close-up of marble-look shower tile and a recessed niche.",
        "Bathroom with blue accent lighting and a dark vanity.",
        "Modern bathroom with blue ceiling lights and dark cabinetry.",
        "Glass shower enclosure beside a finished bathroom vanity.",
        "Marble-look tile inside a shower enclosure.",
        "White vanity and tiled shower in a bright bathroom.",
        "Bathroom floor and shower tile work in progress.",
        "Finished bathroom with a freestanding tub and tiled shower.",
        "Small bathroom floor tiles being installed.",
        "Close-up of a shower fixture set into tile.",
        "Marble-look shower wall with a recessed storage niche.",
        "Shower enclosure under renovation with tile work underway.",
        "Toilet area with a dark blue accent wall.",
        "Bathroom sink and counter during fixture installation.",
        "Bathroom floor tile installation in progress.",
        "Bathroom floor being prepared during a remodel.",
        "Bathroom shower renovation with exposed orange wall protection.",
        "Bathroom with a vanity and shower under renovation.",
        "Close-up of a shower drain set into marble-look tile.",
        "Tiled shower enclosure with glass panels being installed.",
        "Tub and shower alcove framed during a bathroom remodel.",
        "Close-up of a wall-mounted shower fixture set into tile.",
        "Bathroom renovation underway around a shower and vanity.",
        "Finished bathroom with a dark vanity and blue accent lighting.",
        "Marble-look shower wall with a recessed storage niche.",
        "Modern bathroom with a freestanding tub and tiled shower.",
        "Freestanding tub beside a marble-look tiled shower.",
        "Tiled shower enclosure with a window.",
        "Shower enclosure with marble-look tile and glass doors.",
        "Bathroom floor prepared for radiant heating installation.",
        "Radiant heating cable laid out before bathroom floor tiling.",
        "Tiled shower area with a window and gray stone-look walls.",
      ],
      6,
    ),
  },
  {
    id: "flooring",
    title: "Flooring",
    description: "Flooring installation and room refreshes.",
    photos: projectPhotos(
      [
        "Flooring1/f1.jpg",
        "Flooring1/f1.5.jpg",
        ...archivePhotosByProject.flooring,
      ],
      [
        "New wood-look flooring meeting the edge of a bathroom.",
        "Dark wood flooring installed in a living room.",
        "Wood flooring installation underway with material rolls on the floor.",
        "Freshly installed hardwood flooring in a bright room.",
        "Wood-look flooring in a narrow room during installation.",
        "Carpeted room viewed through an open doorway.",
        "Gray floor surface being prepared during a room renovation.",
        "Polished hardwood floor in a bright room with large windows.",
        "Plywood subfloor exposed during flooring work.",
        "Light gray plank flooring installed in an open room.",
        "Wood flooring through a furnished sitting and dining area.",
      ],
      2,
    ),
  },
  {
    id: "roofing",
    title: "Roofing",
    description: "Roof repairs and replacement work.",
    photos: projectPhotos(
      [
        "671576370_1569083768554376_7396653147206621583_n.jpg",
        "671905111_1569083525221067_3928962413081805781_n.jpg",
        ...archivePhotosByProject.roofing,
      ],
      [
        "Close-up of asphalt shingles on a residential roof.",
        "Roof vent and shingles beneath a clear sky.",
        "Residential roof photographed at night during an inspection.",
        "Roof edge and gutter with leaves and debris being cleared.",
      ],
      2,
    ),
  },
];

const homepageHero = document.querySelector(".hero");
const homepageHeroPhotos = galleryProjects
  .filter(({ id }) => ["living-spaces", "kitchens", "exteriors-additions", "bathrooms"].includes(id))
  .map(({ photos }) => photos[0]);

if (homepageHero && homepageHeroPhotos.length > 1) {
  const heroRotationKey = "mansons-home-hero-project-index-v1";
  let lastHeroIndex = -1;

  const showNextHomepageHeroPhoto = () => {
    let nextIndex;
    try {
      const savedIndex = window.sessionStorage.getItem(heroRotationKey);
      const currentIndex = savedIndex === null ? -1 : Number(savedIndex);
      nextIndex = Number.isInteger(currentIndex) && currentIndex >= -1 && currentIndex < homepageHeroPhotos.length
        ? (currentIndex + 1) % homepageHeroPhotos.length
        : 0;
      window.sessionStorage.setItem(heroRotationKey, String(nextIndex));
    } catch (error) {
      console.error("Could not save the homepage hero photo rotation.", error);
      nextIndex = lastHeroIndex < 0
        ? Math.floor(Math.random() * homepageHeroPhotos.length)
        : (lastHeroIndex + 1) % homepageHeroPhotos.length;
    }

    lastHeroIndex = nextIndex;
    homepageHero.style.setProperty("--hero-image", `url("${homepageHeroPhotos[nextIndex].src}")`);
  };

  showNextHomepageHeroPhoto();
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
      showNextHomepageHeroPhoto();
    }
  });
}

const galleryProjectsContainer = document.getElementById("gallery-projects");
const galleryModal = document.getElementById("gallery-modal");
const galleryModalTitle = document.getElementById("gallery-modal-title");
const galleryModalCounter = document.getElementById("gallery-modal-counter");
const galleryModalImage = document.getElementById("gallery-modal-image");
const galleryModalCaption = document.getElementById("gallery-modal-caption");
const galleryModalClose = document.getElementById("gallery-modal-close");
const previousGalleryPhoto = document.getElementById("gallery-photo-previous");
const nextGalleryPhoto = document.getElementById("gallery-photo-next");

if (
  galleryModal &&
  galleryModalTitle &&
  galleryModalCounter &&
  galleryModalImage &&
  galleryModalCaption &&
  galleryModalClose &&
  previousGalleryPhoto &&
  nextGalleryPhoto
) {
  let activeProject = null;
  let activePhotoIndex = 0;
  let lastGalleryTrigger = null;

  const bindProjectTrigger = (trigger, project) => {
    trigger.setAttribute("aria-label", `View photos for ${project.title}`);
    const coverImage = trigger.querySelector("img");
    if (coverImage && project.photos[0]) {
      coverImage.src = project.photos[0].src;
      coverImage.alt = project.photos[0].alt;
    }

    const photoCount = trigger.querySelector("[data-gallery-photo-count]");
    if (photoCount) {
      const photoLabel = project.photos.length === 1 ? "photo" : "photos";
      photoCount.textContent = `${project.photos.length} ${photoLabel}`;
      const actionIcon = document.createElement("span");
      actionIcon.className = "icon material-symbols-outlined";
      actionIcon.setAttribute("aria-hidden", "true");
      actionIcon.textContent = "arrow_forward";
      photoCount.append(" ", actionIcon);
    }

    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      activeProject = project;
      activePhotoIndex = 0;
      lastGalleryTrigger = trigger;
      updateGalleryPhoto();
      galleryModal.showModal();
      galleryModalClose.focus();
    });
  };

  const renderGalleryProjects = () => {
    galleryProjects.forEach((project) => {
      const card = document.createElement("article");
      card.className = "work-card";

      const trigger = document.createElement("a");
      trigger.className = "gallery-project-trigger";
      trigger.href = "#gallery";
      trigger.dataset.galleryProject = project.id;

      const cover = document.createElement("img");
      cover.src = project.photos[0].src;
      cover.alt = project.photos[0].alt;
      cover.loading = "lazy";
      cover.decoding = "async";

      const copy = document.createElement("div");
      copy.className = "work-card-copy";

      const title = document.createElement("h2");
      title.textContent = project.title;

      const description = document.createElement("p");
      description.textContent = project.description;

      const photoCount = document.createElement("span");
      photoCount.className = "gallery-project-action";
      photoCount.dataset.galleryPhotoCount = "";

      copy.append(title, description, photoCount);
      trigger.append(cover, copy);
      card.append(trigger);
      galleryProjectsContainer.append(card);
      bindProjectTrigger(trigger, project);
    });
  };

  const updateGalleryPhoto = () => {
    const photo = activeProject.photos[activePhotoIndex];
    galleryModalTitle.textContent = activeProject.title;
    galleryModalCounter.textContent = `Photo ${activePhotoIndex + 1} of ${activeProject.photos.length}`;
    galleryModalImage.src = photo.src;
    galleryModalImage.alt = photo.alt;
    galleryModalCaption.textContent = photo.alt;
    previousGalleryPhoto.disabled = activePhotoIndex === 0;
    nextGalleryPhoto.disabled = activePhotoIndex === activeProject.photos.length - 1;
  };

  const moveGalleryPhoto = (direction) => {
    const nextIndex = activePhotoIndex + direction;
    if (activeProject && nextIndex >= 0 && nextIndex < activeProject.photos.length) {
      activePhotoIndex = nextIndex;
      updateGalleryPhoto();
    }
  };

  previousGalleryPhoto.addEventListener("click", () => moveGalleryPhoto(-1));
  nextGalleryPhoto.addEventListener("click", () => moveGalleryPhoto(1));
  galleryModalClose.addEventListener("click", () => galleryModal.close());
  galleryModal.addEventListener("click", (event) => {
    if (event.target === galleryModal) {
      galleryModal.close();
    }
  });
  galleryModal.addEventListener("close", () => lastGalleryTrigger?.focus());
  document.addEventListener("keydown", (event) => {
    if (!galleryModal.open) {
      return;
    }
    if (event.key === "Escape") {
      galleryModal.close();
    } else if (event.key === "ArrowLeft") {
      moveGalleryPhoto(-1);
    } else if (event.key === "ArrowRight") {
      moveGalleryPhoto(1);
    }
  });

  if (galleryProjectsContainer) {
    renderGalleryProjects();
  }

  document.querySelectorAll("[data-gallery-project]").forEach((trigger) => {
    if (galleryProjectsContainer?.contains(trigger)) {
      return;
    }

    const project = galleryProjects.find(({ id }) => id === trigger.dataset.galleryProject);
    if (!project) {
      console.error(`No gallery project matches "${trigger.dataset.galleryProject}".`);
      return;
    }
    bindProjectTrigger(trigger, project);
  });
}

const cookiePreferenceKey = "mansons-cookie-preferences-v1";
const consentMarkup = `
  <aside class="cookie-banner" id="cookie-banner" aria-labelledby="cookie-banner-title" hidden>
    <div class="cookie-banner-copy">
      <h2 id="cookie-banner-title">Your cookie preferences</h2>
      <p>This site stores your choice in your browser. We do not currently use analytics or advertising cookies. Read our <a href="privacy-policy.html">Privacy Policy</a>.</p>
      <p class="cookie-status" id="cookie-banner-status" role="status" aria-live="polite"></p>
    </div>
    <div class="cookie-actions">
      <button class="button button-outline" id="reject-optional-cookies" type="button">Reject Optional</button>
      <button class="button cookie-settings-trigger" type="button">Cookie Settings</button>
      <button class="button" id="allow-cookies" type="button">Allow Cookies</button>
    </div>
  </aside>
  <dialog class="cookie-dialog" id="cookie-settings-dialog" aria-labelledby="cookie-dialog-title">
    <div class="cookie-dialog-content">
      <div class="cookie-dialog-heading">
        <h2 id="cookie-dialog-title">Cookie Settings</h2>
        <button class="cookie-close" id="close-cookie-settings" type="button" aria-label="Close cookie settings"><span class="icon material-symbols-outlined" aria-hidden="true">close</span></button>
      </div>
      <p>We do not currently use analytics or advertising cookies. Your choices are saved in this browser. If optional tools are added later, your settings can be used to respect your choice.</p>
      <label class="cookie-option">
        <input type="checkbox" checked disabled />
        <span><strong>Essential storage</strong><small>Remembers your cookie preference and is always on.</small></span>
      </label>
      <label class="cookie-option">
        <input type="checkbox" id="analytics-cookie-choice" />
        <span><strong>Analytics</strong><small>Optional measurement cookies, if added to this site.</small></span>
      </label>
      <label class="cookie-option">
        <input type="checkbox" id="marketing-cookie-choice" />
        <span><strong>Advertising</strong><small>Optional advertising cookies, if added to this site.</small></span>
      </label>
      <p class="cookie-status" id="cookie-dialog-status" role="status" aria-live="polite"></p>
      <div class="cookie-dialog-actions">
        <button class="button button-outline" id="reject-dialog-cookies" type="button">Reject Optional</button>
        <button class="button button-outline" id="save-cookie-settings" type="button">Save Settings</button>
        <button class="button" id="allow-dialog-cookies" type="button">Allow Cookies</button>
      </div>
    </div>
  </dialog>
`;

document.body.insertAdjacentHTML("beforeend", consentMarkup);

const cookieBanner = document.getElementById("cookie-banner");
const cookieDialog = document.getElementById("cookie-settings-dialog");
const cookieBannerStatus = document.getElementById("cookie-banner-status");
const cookieDialogStatus = document.getElementById("cookie-dialog-status");
const analyticsChoice = document.getElementById("analytics-cookie-choice");
const marketingChoice = document.getElementById("marketing-cookie-choice");

const readCookiePreferences = () => {
  let stored;
  try {
    stored = window.localStorage.getItem(cookiePreferenceKey);
  } catch (error) {
    console.error("Could not read cookie preferences from browser storage.", error);
    return null;
  }

  if (!stored) {
    return null;
  }

  try {
    const preferences = JSON.parse(stored);
    if (
      preferences &&
      typeof preferences === "object" &&
      typeof preferences.analytics === "boolean" &&
      typeof preferences.marketing === "boolean"
    ) {
      return preferences;
    }
    console.warn("Saved cookie preferences are invalid and will be requested again.");
  } catch (error) {
    console.error("Could not parse saved cookie preferences.", error);
  }
  return null;
};

const savedCookiePreferences = readCookiePreferences();
window.mrrCookiePreferences = savedCookiePreferences;
cookieBanner.hidden = Boolean(savedCookiePreferences);

const openCookieSettings = () => {
  const preferences = readCookiePreferences();
  analyticsChoice.checked = preferences?.analytics ?? false;
  marketingChoice.checked = preferences?.marketing ?? false;
  cookieDialogStatus.textContent = "";
  if (!cookieDialog.open) {
    cookieDialog.showModal();
  }
};

const saveCookiePreferences = (analytics, marketing) => {
  const preferences = {
    essential: true,
    analytics,
    marketing,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(cookiePreferenceKey, JSON.stringify(preferences));
  } catch (error) {
    console.error("Could not save cookie preferences to browser storage.", error);
    const message = "Your preference could not be saved in this browser. Check its storage settings and try again.";
    cookieBannerStatus.textContent = message;
    cookieDialogStatus.textContent = message;
    return;
  }

  window.mrrCookiePreferences = preferences;
  cookieBanner.hidden = true;
  cookieDialog.close();
};

document.querySelectorAll(".cookie-settings-trigger").forEach((button) => {
  button.addEventListener("click", openCookieSettings);
});

document.getElementById("allow-cookies").addEventListener("click", () => saveCookiePreferences(true, true));
document.getElementById("reject-optional-cookies").addEventListener("click", () => saveCookiePreferences(false, false));
document.getElementById("close-cookie-settings").addEventListener("click", () => cookieDialog.close());
document.getElementById("allow-dialog-cookies").addEventListener("click", () => saveCookiePreferences(true, true));
document.getElementById("reject-dialog-cookies").addEventListener("click", () => saveCookiePreferences(false, false));
document.getElementById("save-cookie-settings").addEventListener("click", () => {
  saveCookiePreferences(analyticsChoice.checked, marketingChoice.checked);
});

"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/whatsapp";


type Product = {
  name: string;
  description: string;
  price: number;
  image: string;
  imageAlt: string;
  tag: string;
};

type CartItem = Product & {
  quantity: number;
};

const products: Product[] = [
  {
    name: "HAOZEN PRO",
    description: "A pet grooming vacuum system for managing loose hair during grooming.",
    price: 249,
    image: "/products/Pet-Grooming-Vacuum-Cleaner.jpg",
    imageAlt: "Pet grooming vacuum and attachments on display stands",
    tag: "FEATURED",
  },
  {
    name: "HAOZEN ONE",
    description: "A cordless pet vacuum for picking up loose hair between grooming sessions.",
    price: 199,
    image: "/products/cordless-pet-vacuum1.webp",
    imageAlt: "White cordless pet vacuum with brush attachments",
    tag: "EVERYDAY CARE",
  },
  {
    name: "HAOZEN CLEAN",
    description: "A pet vacuum system for cleaning up loose hair as part of your grooming routine.",
    price: 229,
    image: "/products/Pet-Vacuum-Cleaner.png",
    imageAlt: "Pet vacuum with a clear canister, hose, and grooming attachments",
    tag: "PET CARE",
  },
  {
    name: "HAOZEN PRO EDITION",
    description: "A pet grooming kit that brings brushes, scissors, and other tools together.",
    price: 249,
    image: "/products/haozen-pro.jpg",
    imageAlt: "Open grooming kit with scissors, brushes, and other tools arranged inside",
    tag: "HAOZEN COLLECTION",
  },
  {
    name: "PET GROOMING SYSTEM",
    description: "A pet grooming system with attachments for your regular coat-care routine.",
    price: 229,
    image: "/products/a0aa7d70-9b01-4511-bfa8-d425906f2ba6.jpg",
    imageAlt: "Pet grooming system with a flexible hose and attachments laid out below",
    tag: "GROOMING",
  },
  {
    name: "PET HAIR CARE",
    description: "Grooming equipment for everyday dog hair care and loose-hair cleanup.",
    price: 199,
    image: "/products/Pet-Grooming-Vacuum-Cleaner.jpg",
    imageAlt: "Pet grooming vacuum and attachments on display stands",
    tag: "PET ESSENTIALS",
  },
];

const accessories = [
  {
    name: "Grooming Brush",
    image: "/products/Double-Sided-Pet-Grooming-Brus1.webp",
    imageAlt: "Green and black double-sided grooming brush with its brush heads",
  },
  {
    name: "Pet Hair Dryer",
    image: "/products/pet-hair-dryer.png",
    imageAlt: "White pet hair dryer with a flexible hose and separate nozzles",
  },
  {
    name: "Dematting Comb",
    image: "/products/Pet-Dematting-Comb1.jpg",
    imageAlt: "Three green dematting combs with different tooth shapes",
  },
  {
    name: "Grooming Scissors",
    image: "/products/Pet-Grooming-Thinning-Scissor1.jpg",
    imageAlt: "Silver grooming thinning scissors with blue finger rings",
  },
];

const gallery: { image: string; title: string; imageAlt: string; album?: string }[] = [
  {
    image: "/products/photo_2026-11-20_22-44-50.jpg",
    title: "Pet Grooming Vacuum System",
    imageAlt: "Pet grooming vacuum with a flexible hose and a row of attachments",
  },
  {
    image: "/products/photo_2026-11-20_22-45-35.jpg",
    title: "Grooming Vacuum in Use",
    imageAlt: "Dog beside a handheld pet vacuum and its attachments",
  },
  {
    image: "/products/photo_2026-11-20_22-46-00.jpg",
    title: "Grooming Vacuum Attachments",
    imageAlt: "Pet grooming vacuum attachments arranged in a row",
  },
  {
    image: "/products/photo_2026-11-20_22-46-46.jpg",
    title: "Pet Grooming Vacuum for Cats",
    imageAlt: "White cat beside a pet grooming vacuum against an orange backdrop",
  },
  {
    image: "/products/photo_2026-11-20_22-46-57.jpg",
    title: "Complete Grooming Vacuum Setup",
    imageAlt: "Pet grooming vacuum with its hose and a stand holding attachments",
  },
  {
    image: "/products/photo_2026-11-21_07-58-52.jpg",
    title: "Pet Feeding & Water Dispensers",
    imageAlt: "Blue pet water dispenser and pink dry-food dispenser",
  },
  {
    image: "/products/photo_2026-11-21_08-00-39.jpg",
    title: "Pet Harness & Leash",
    imageAlt: "Cat wearing a purple harness and leash",
  },
  {
    image: "/products/photo_2026-11-21_08-00-45.jpg",
    title: "Pet Nail Grooming Scissors",
    imageAlt: "Pink and white pet nail scissors next to their packaging",
  },
  {
    image: "/products/photo_2026-11-21_08-01-16.jpg",
    title: "Pet Finger Toothbrush",
    imageAlt: "Silicone finger toothbrush shown with a cat and dog",
  },
  {
    image: "/products/photo_2026-11-21_08-01-25.jpg",
    title: "Cordless Pet Trimmers",
    imageAlt: "Four handheld pet trimmers in pastel colors beside photos of paws",
  },
  {
    image: "/products/photo_2026-11-21_08-04-05.jpg",
    title: "Pet Grooming Tool Collection",
    imageAlt: "Pet grooming tools and coat care products arranged on a table",
  },
  {
    image: "/products/photo_2026-11-21_08-04-18.jpg",
    title: "Dog Grooming Brush & Scissor Set",
    imageAlt: "Dog beside a set of grooming brushes, combs, and scissors",
  },
  {
    image: "/products/photo_2026-11-21_08-04-32.jpg",
    title: "Pet Grooming Tools Set",
    imageAlt: "Pet grooming brush, scissors, comb, and trimmer on a green mat",
  },
  {
    image: "/products/photo_2026-11-21_08-12-08.jpg",
    title: "Grooming Accessories Collection",
    imageAlt: "Pet grooming brush, scissors, comb, and trimmer on a green mat",
  },
  {
    image: "/products/web design.jpg",
    title: "Slicker Brush in Use",
    imageAlt: "Person using a slicker brush on a dog beside a pet grooming vacuum",
  },
  {
    image: "/products/web oet 4.jpg",
    title: "Pet Hair Remover",
    imageAlt: "Handheld pet hair remover being used on a sofa cushion",
  },
  {
    image: "/products/web pet 3.jpg",
    title: "Pet Deshedding Brush",
    imageAlt: "Close-up of a deshedding brush being used on a light-colored coat",
  },
  {
    image: "/products/Cat bed and scratching post.jpg",
    title: "Cat Bed & Scratching Post",
    imageAlt: "Cat bed and scratching post for pet comfort",
    album: "Pet Beds & Comfort",
  },
  {
    image: "/products/Cat tree and accessories.jpg",
    title: "Cat Tree & Accessories",
    imageAlt: "Cat tree and accessories for climbing and resting",
    album: "Pet Beds & Comfort",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
 const [activeGalleryAlbum, setActiveGalleryAlbum] = useState("All");
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const [customerName, setCustomerName] = useState("");
  const [customerContact, setCustomerContact] = useState("");
  const [customerLocation, setCustomerLocation] = useState("");
  const [customerNote, setCustomerNote] = useState("");

  const [showServiceForm, setShowServiceForm] = useState(false);
  const [serviceName, setServiceName] = useState("");
  const [serviceContact, setServiceContact] = useState("");
  const [serviceMessage, setServiceMessage] = useState("");

  const galleryAlbums = ['All', 'Grooming Vacuums & Equipment', 'Grooming Tools & Accessories', 'Trimmers & Hair Removal', 'Feeding & Water Accessories', 'Harnesses & Walking Accessories', 'Pet Dental Accessories', 'Pet Beds & Comfort'];

  const galleryWithAlbums = gallery.map((item, index) => ({
    ...item,
    album: item.album ??
      (index <= 4 ? 'Grooming Vacuums & Equipment' :
      index === 9 || index === 15 ? 'Trimmers & Hair Removal' :
      index === 5 ? 'Feeding & Water Accessories' :
      index === 6 ? 'Harnesses & Walking Accessories' :
      index === 8 ? 'Pet Dental Accessories' :
      'Grooming Tools & Accessories'),
    originalIndex: index,
  }));

  const filteredGallery =
    activeGalleryAlbum === 'All'
      ? galleryWithAlbums
      : galleryWithAlbums.filter(
          (item) => item.album === activeGalleryAlbum
        );
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function addToCart(product: Product) {
    setCartItems((current) => {
      const existing = current.find(
        (item) => item.name === product.name
      );

      if (existing) {
        return current.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });

    setCartOpen(true);
    setShowServiceForm(false);
  }

  function updateQuantity(name: string, change: number) {
    setCartItems((current) =>
      current
        .map((item) =>
          item.name === name
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeItem(name: string) {
    setCartItems((current) =>
      current.filter((item) => item.name !== name)
    );
  }

  function checkout() {
    if (cartItems.length === 0) {
      alert("Your shopping bag is empty.");
      return;
    }

    if (
      !customerName.trim() ||
      !customerContact.trim() ||
      !customerLocation.trim()
    ) {
      alert(
        "Please enter your name, contact number and delivery location."
      );
      return;
    }

    const orderLines = cartItems
      .map(
        (item) =>
          `${item.name} x ${item.quantity} = $${item.price * item.quantity}`
      )
      .join("\n");

    const message = `Hello HAOZEN, I would like to place an order.

Customer name: ${customerName.trim()}
Contact number: ${customerContact.trim()}
Location: ${customerLocation.trim()}

ORDER DETAILS:
${orderLines}

Total items: ${cartCount}
Estimated total: $${cartTotal}

Additional information:
${customerNote.trim() || "None"}

Please confirm availability, final pricing and delivery details. Thank you.`;

    window.open(
      whatsappLink(message),
      "_blank",
      "noopener,noreferrer"
    );
  }

  function submitCustomerService() {
    if (
      !serviceName.trim() ||
      !serviceContact.trim() ||
      !serviceMessage.trim()
    ) {
      alert("Please complete all customer service fields.");
      return;
    }

    const message = `Hello HAOZEN Customer Service,

Name: ${serviceName.trim()}
Contact: ${serviceContact.trim()}

My enquiry:
${serviceMessage.trim()}

Please assist me. Thank you.`;

    window.open(
      whatsappLink(message),
      "_blank",
      "noopener,noreferrer"
    );
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <main>
      <div className="announcement">
        HAOZEN PET GROOMING • WE SHIP TO THE USA &amp; Canada
      </div>

      <header className="header">
        <a href="#home" className="logo">
          HAOZEN<span>.</span>
        </a>

        <button
          className="menuButton"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          ☰
        </button>

        <nav
          className={menuOpen ? "nav open" : "nav"}
          aria-label="Main navigation"
        >
          <a href="#home" onClick={closeMenu}>HOME</a>
          <a href="#collection" onClick={closeMenu}>COLLECTION</a>
          <a href="#accessories" onClick={closeMenu}>ACCESSORIES</a>
          <a href="#gallery" onClick={closeMenu}>GALLERY</a>
          <a href="#about" onClick={closeMenu}>OUR STORY</a>
          <a href="#contact" onClick={closeMenu}>CUSTOMER SERVICE</a>
        </nav>

        <button
          className="cartButton"
          onClick={() => setCartOpen(true)}
          aria-label={`Open shopping bag with ${cartCount} items`}
        >
          BAG ({cartCount})
        </button>
      </header>

      <section className="hero" id="home">
        <div className="heroContent">
          <p className="eyebrow">
            PREMIUM PET CARE TECHNOLOGY
          </p>

          <h1>
            PREMIUM PET GROOMING.
            <br />
            <span>BETTER EVERYDAY CARE.</span>
          </h1>

          <p className="heroText">
            Explore HAOZEN&apos;s premium pet accessories and equipment, thoughtfully
            selected to make everyday life with dogs and cats easier. Discover
            practical grooming tools, pet essentials and innovative equipment.
            Affordable international shipping to customers in the United States and Canada.
          </p>

          <a href="#collection" className="goldButton">
            EXPLORE COLLECTION →
          </a>
        </div>

        <div className="heroImage">
          <img
            src="/products/HEADER.jpg"
            alt="A dog and cat beside a HAOZEN pet grooming vacuum in a living room"
          />
          <p>DISCOVER THE HAOZEN COLLECTION</p>
        </div>
      </section>

      <section className="benefits">
        <div>
          <span>✧</span>
          <h3>THOUGHTFUL DESIGN</h3>
          <p>Practical solutions for pet lovers.</p>
        </div>

        <div>
          <span>◇</span>
          <h3>EVERYDAY CARE</h3>
          <p>Products designed for daily routines.</p>
        </div>

        <div>
          <span>♡</span>
          <h3>MADE FOR PET LOVERS</h3>
          <p>Because your pets deserve care.</p>
        </div>
      </section>

            <section className="collection" id="collection">
        <div className="sectionHeading">
          <p className="eyebrow">THE HAOZEN EXPERIENCE</p>

          <h2>EXPLORE OUR PET COLLECTIONS</h2>

          <p>
            Discover thoughtfully selected pet grooming equipment
            and practical accessories for dogs and cats. Explore
            our collections to find products that suit your needs.
          </p>
        </div>

        <div className="collectionAlbums">
          {[
            {
              title: "Grooming Vacuums & Equipment",
              image: "/products/photo_2026-11-20_22-44-50.jpg",
              description: "Discover complete grooming vacuum systems and equipment.",
              album: "Grooming Vacuums & Equipment",
            },
            {
              title: "Grooming Tools & Accessories",
              image: "/products/photo_2026-11-21_08-04-18.jpg",
              description: "Explore brushes, combs, scissors and everyday grooming tools.",
              album: "Grooming Tools & Accessories",
            },
            {
              title: "Trimmers & Hair Removal",
              image: "/products/photo_2026-11-21_08-01-25.jpg",
              description: "Browse cordless trimmers and practical hair-removal tools.",
              album: "Trimmers & Hair Removal",
            },
            {
              title: "Feeding & Water Accessories",
              image: "/products/photo_2026-11-21_07-58-52.jpg",
              description: "Explore practical feeding and water accessories for pets.",
              album: "Feeding & Water Accessories",
            },
            {
              title: "Harnesses & Walking Accessories",
              image: "/products/photo_2026-11-21_08-00-39.jpg",
              description: "Discover accessories for comfortable everyday walks.",
              album: "Harnesses & Walking Accessories",
            },
            {
              title: "Pet Dental Accessories",
              image: "/products/photo_2026-11-21_08-01-16.jpg",
              description: "Explore practical dental accessories for dogs and cats.",
              album: "Pet Dental Accessories",
            },
            {
              title: "Pet Beds & Comfort",
              image: "/products/Cat bed and scratching post.jpg",
              description: "Discover comfortable resting spaces and climbing accessories for cats.",
              album: "Pet Beds & Comfort",
            },
          ].map((item) => (
            <button
              className="collectionAlbum"
              key={item.title}
              type="button"
              onClick={() => {
                setActiveGalleryAlbum(item.album);
                document.getElementById("gallery")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
            >
              <div className="collectionAlbumImage">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />
              </div>

              <div className="collectionAlbumInfo">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span>EXPLORE COLLECTION</span>
              </div>
            </button>
          ))}
        </div>
        <div className="sectionHeading" style={{ marginTop: "65px" }}>
          <p className="eyebrow">THE HAOZEN COLLECTION</p>
          <h2>DISCOVER OUR PRODUCTS</h2>
        </div>

        <div className="products">
          {products.slice(0, 3).map((product, index) => {
            const slug = ["haozen-pro", "haozen-one", "haozen-clean"][index];

            return (
              <article className="productCard" key={slug}>
                <div className="productImage">
                  <span className="tag">{product.tag}</span>
                  <a href={`/products/${slug}`}>
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      loading="lazy"
                    />
                  </a>
                </div>

                <div className="productInfo">
                  <h3>
                    <a href={`/products/${slug}`}>
                      {product.name}
                    </a>
                  </h3>

                  <p>{product.description}</p>

                  <div className="productBottom">
                    <strong>${product.price} USD</strong>
                    <a
                      href={`/products/${slug}`}
                      className="viewProductLink"
                    >
                      VIEW PRODUCT →
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="accessories" id="accessories">
        <div className="sectionHeading">
          <p className="eyebrow">THE DETAILS MATTER</p>

          <h2>PET GROOMING ACCESSORIES</h2>

          <p>
            Find brushes, pet hair dryers, dematting combs, and grooming
            scissors to round out your dog or cat&apos;s coat care routine.
          </p>
        </div>

        <div className="accessoryGrid">
          {accessories.map((item) => (
            <article
              className="accessoryCard"
              key={item.name}
            >
              <img
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
              />

              <h3>{item.name}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="gallerySection" id="gallery">
        <div className="sectionHeading">
          <p className="eyebrow">THE WORLD OF HAOZEN</p>

          <h2>PREMIUM PET ACCESSORIES &amp; EQUIPMENT</h2>

          <p>
            Explore HAOZEN's collection of premium pet grooming tools, accessories, and practical equipment
            for dogs and cats. Discover quality pet products available for delivery to the USA and Canada. Contact us on WhatsApp for enquiries.
          </p>
        </div>

        <div className="galleryFilters" role="group" aria-label="Filter gallery by category">
          {galleryAlbums.map((album) => (
            <button
              key={album}
              type="button"
              className={activeGalleryAlbum === album ? "galleryFilter active" : "galleryFilter"}
              aria-pressed={activeGalleryAlbum === album}
              onClick={() => setActiveGalleryAlbum(album)}
            >
              {album}
            </button>
          ))}
        </div>

        <div className="galleryGrid">
          {filteredGallery.map(({ image, imageAlt, title, album, originalIndex }) => (
            <article className="galleryItem" key={image}>
              <div className="galleryImageFrame">
                <img src={image} alt={imageAlt} loading="lazy" />
              </div>
              <div className="galleryCardInfo">
                <span className="galleryAlbumLabel">{album}</span>
                <h3>{title}</h3>
                <a
                  href={whatsappLink(`Hello HAOZEN, I would like to enquire about the item shown in Gallery picture ${originalIndex + 1}.`)}
                  className="accessoryLink galleryEnquiryLink"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ENQUIRE ABOUT THIS ITEM
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="story" id="about">
  <p className="eyebrow">THE HAOZEN STORY</p>

  <h2>
    THOUGHTFUL PRODUCTS.
    <br />
    <span>BETTER EVERYDAY CARE.</span>
  </h2>

  <p>
    HAOZEN is a pet accessories and equipment brand dedicated
    to making everyday pet care more practical and convenient.
    We bring together pet grooming equipment and accessories
    designed for dog and cat owners who value quality,
    functionality and affordability.

    From pet grooming vacuum systems to everyday grooming
    tools, our collection focuses on practical products that
    help make caring for your pets easier.

    Our goal is to make quality pet equipment more accessible
    while helping pet owners create better everyday care routines.

    We welcome customers from the United States and Canada and aim to keep international shipping costs affordable. Shipping fees and estimated delivery times are confirmed individually through WhatsApp before payment.
  </p>

  <a href="#collection" className="goldButton">
    DISCOVER OUR COLLECTION
  </a>
</section>

      <section className="contactSection" id="contact">
        <p className="eyebrow">WE ARE HERE TO HELP</p>

        <h2>CUSTOMER SERVICE</h2>

        <p>
          Have a question about our pet accessories and equipment, an order or delivery to the United States or Canada? Contact the HAOZEN customer-care team for product availability, order assistance, affordable shipping costs and estimated delivery times before payment.
        </p>

        <div className="contactForm">
          <input
            type="text"
            placeholder="Your full name"
            aria-label="Your full name"
            value={serviceName}
            onChange={(event) =>
              setServiceName(event.target.value)
            }
          />

          <input
            type="text"
            placeholder="Your contact number"
            aria-label="Your contact number"
            value={serviceContact}
            onChange={(event) =>
              setServiceContact(event.target.value)
            }
          />

          <textarea
            placeholder="How can we help you?"
            aria-label="Your customer service enquiry"
            value={serviceMessage}
            onChange={(event) =>
              setServiceMessage(event.target.value)
            }
          />

          <button
            className="goldButton"
            onClick={submitCustomerService}
          >
            SEND ENQUIRY ↗
          </button>
        </div>

        <p className="contactSmall">
          You can also use the customer service option in your shopping bag.
        </p>
      </section>

      <footer>
        <a className="logo" href="#home">
          HAOZEN<span>.</span>
        </a>

        <p>Premium pet grooming products. We ship to the USA and Canada.</p>

        <div className="footerLinks">
          <a href="#collection">SHOP</a>
          <a href="#about">ABOUT</a>
          <a href="#contact">CUSTOMER SERVICE</a>
        </div>

        <small>© 2026 HAOZEN. ALL RIGHTS RESERVED.</small>
      </footer>

      {cartOpen && (
        <div
          className="cartOverlay"
          onClick={() => setCartOpen(false)}
        >
          <section
            className="cartDrawer"
            onClick={(event) => event.stopPropagation()}
            aria-label="Shopping bag"
          >
            <div className="cartHeader">
              <h2>YOUR SHOPPING BAG</h2>

              <button
                className="closeCart"
                onClick={() => setCartOpen(false)}
                aria-label="Close shopping bag"
              >
                ×
              </button>
            </div>

            {cartItems.length === 0 ? (
              <div className="emptyCart">
                <p>Your shopping bag is currently empty.</p>

                <button
                  className="goldButton"
                  onClick={() => setCartOpen(false)}
                >
                  CONTINUE SHOPPING
                </button>
              </div>
            ) : (
              <>
                <div className="cartItems">
                  {cartItems.map((item) => (
                    <div
                      className="cartItem"
                      key={item.name}
                    >
                      <img
                        src={item.image}
                        alt={`${item.name} in your HAOZEN shopping bag`}
                      />

                      <div className="cartItemInfo">
                        <h3>{item.name}</h3>

                        <p>${item.price} each</p>

                        <div className="quantityControls">
                          <button
                            onClick={() =>
                              updateQuantity(item.name, -1)
                            }
                            aria-label={`Decrease ${item.name} quantity`}
                          >
                            −
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() =>
                              updateQuantity(item.name, 1)
                            }
                            aria-label={`Increase ${item.name} quantity`}
                          >
                            +
                          </button>
                        </div>

                        <button
                          className="removeItem"
                          onClick={() => removeItem(item.name)}
                        >
                          REMOVE
                        </button>
                      </div>

                      <strong>
                        ${item.price * item.quantity}
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="cartForm">
                  <h3>ORDER INFORMATION</h3>

                  <input
                    type="text"
                    placeholder="Your name"
                    aria-label="Your name"
                    value={customerName}
                    onChange={(event) =>
                      setCustomerName(event.target.value)
                    }
                  />

                  <input
                    type="tel"
                    placeholder="Your contact number"
                    aria-label="Your contact number"
                    value={customerContact}
                    onChange={(event) =>
                      setCustomerContact(event.target.value)
                    }
                  />

                  <input
                    type="text"
                    placeholder="Your delivery location"
                    aria-label="Your delivery location"
                    value={customerLocation}
                    onChange={(event) =>
                      setCustomerLocation(event.target.value)
                    }
                  />

                  <textarea
                    placeholder="Additional notes or bulk order requests"
                    aria-label="Additional order information"
                    value={customerNote}
                    onChange={(event) =>
                      setCustomerNote(event.target.value)
                    }
                  />

                  <div className="cartTotal">
                    <span>Total ({cartCount} items)</span>

                    <strong>${cartTotal}</strong>
                  </div>

                  <div className="checkoutChoices">
                    <button
                      className="checkoutButton"
                      onClick={checkout}
                    >
                      WHATSAPP ORDER ↗
                    </button>

                    <button
                      className="serviceChoiceButton"
                      onClick={() => {
                        setShowServiceForm(!showServiceForm);
                      }}
                    >
                      CUSTOMER SERVICE
                    </button>
                  </div>

                  {showServiceForm && (
                    <div className="serviceForm">
                      <h3>CONTACT HAOZEN CUSTOMER CARE</h3>

                      <p>
                        Have a question about a product, order or delivery
                        to Canada or the United States? Send our team an enquiry.
                      </p>

                      <input
                        type="text"
                        placeholder="Your full name"
                        aria-label="Customer service full name"
                        value={serviceName}
                        onChange={(event) =>
                          setServiceName(event.target.value)
                        }
                      />

                      <input
                        type="text"
                        placeholder="Your contact number"
                        aria-label="Customer service contact number"
                        value={serviceContact}
                        onChange={(event) =>
                          setServiceContact(event.target.value)
                        }
                      />

                      <textarea
                        placeholder="How can we help you?"
                        aria-label="Customer service message"
                        value={serviceMessage}
                        onChange={(event) =>
                          setServiceMessage(event.target.value)
                        }
                      />

                      <button
                        className="checkoutButton"
                        onClick={submitCustomerService}
                      >
                        SEND ENQUIRY ↗
                      </button>
                    </div>
                  )}

                  <p className="checkoutNote">
                    Your order details will be sent to HAOZEN customer care
                    for confirmation. Please review your message before sending.
                  </p>
                </div>
              </>
            )}
          </section>
        </div>
      )}

      <button
        className="floatingBag"
        onClick={() => setCartOpen(true)}
        aria-label={`Open shopping bag with ${cartCount} items`}
      >
        BAG ({cartCount})
      </button>

      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          background: #11110f;
          color: #f5f1e8;
          font-family: Arial, Helvetica, sans-serif;
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        button,
        input,
        textarea {
          font: inherit;
        }

        button {
          cursor: pointer;
        }

        .announcement {
          background: #c4a366;
          color: #17140e;
          text-align: center;
          padding: 11px;
          font-size: 10px;
          letter-spacing: 2px;
          font-weight: bold;
        }

        .header {
          min-height: 78px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 5%;
          border-bottom: 1px solid #ffffff20;
          background: #10100f;
          position: sticky;
          top: 0;
          z-index: 10;
        }

        .logo {
          font-family: Georgia, serif;
          font-size: 31px;
          letter-spacing: 4px;
          font-weight: bold;
        }

        .logo span {
          color: #c4a366;
        }

        .nav {
          display: flex;
          gap: 17px;
        }

        .nav a,
        .cartButton {
          font-size: 10px;
          letter-spacing: 1px;
          color: #ddd4c3;
        }

        .nav a:hover {
          color: #c4a366;
        }

        .cartButton {
          background: transparent;
          border: 1px solid #c4a366;
          padding: 12px 15px;
          color: #c4a366;
        }

        .menuButton {
          display: none;
          background: none;
          border: 0;
          color: #c4a366;
          font-size: 25px;
        }

        .hero {
  min-height: 620px;
  display: grid;
  grid-template-columns: 1fr;
  align-items: center;
  padding: 75px 8%;
  background:
    linear-gradient(90deg, rgba(0,0,0,0.35), rgba(0,0,0,0.05)),
    url("/products/HEADER.jpg") center center / cover no-repeat;
}

        .eyebrow {
          color: #c4a366;
          letter-spacing: 3px;
          font-size: 10px;
          font-weight: bold;
        }

        .hero h1 {
          font-family: Georgia, serif;
          font-size: clamp(40px, 5vw, 65px);
          line-height: 1.1;
          font-weight: normal;
        }

        .hero h1 span,
        .story h2 span {
          color: #c4a366;
        }

        .heroText {
          max-width: 430px;
          line-height: 1.9;
          color: #bcb8ae;
          font-size: 14px;
          margin-bottom: 30px;
        }

        .goldButton {
          display: inline-block;
          background: #c4a366;
          color: #17140e;
          padding: 16px 23px;
          font-size: 10px;
          letter-spacing: 1.5px;
          font-weight: bold;
          border: 0;
        }

        .goldButton:hover {
          background: #e0c58d;
        }

        .heroImage {
  display: none;
}

        .heroImage img {
          width: 100%;
          max-height: 410px;
          object-fit: contain;
          background: #f0ede7;
          border-radius: 8px;
          padding: 15px;
        }

        .heroImage p {
          color: #c4a366;
          font-size: 10px;
          letter-spacing: 3px;
        }

        .benefits {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          padding: 40px 8%;
          background: #1a1916;
          border-top: 1px solid #c4a36655;
          border-bottom: 1px solid #c4a36655;
          text-align: center;
          gap: 20px;
        }

        .benefits span {
          color: #c4a366;
          font-size: 25px;
        }

        .benefits h3 {
          font-size: 10px;
          letter-spacing: 2px;
        }

        .benefits p {
          font-size: 12px;
          color: #aaa49a;
        }

        .collection,
        .accessories {
          padding: 85px 8%;
          background: #f1eee7;
          color: #171612;
        }

        .sectionHeading {
          text-align: center;
          margin-bottom: 40px;
        }

        .sectionHeading h2 {
          font-family: Georgia, serif;
          font-weight: normal;
          font-size: 36px;
          letter-spacing: 2px;
        }

        .sectionHeading > p:last-child {
          color: #77736b;
          font-size: 13px;
        }
        .collectionAlbums {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .collectionAlbum {
          display: flex;
          flex-direction: column;
          min-width: 0;
          padding: 0;
          overflow: hidden;
          text-align: left;
          color: #f5f1e8;
          background: #1d1c18;
          border: 1px solid #c4a36655;
          border-radius: 5px;
          transition: transform 0.3s ease, border-color 0.3s ease;
        }

        .collectionAlbum:hover {
          transform: translateY(-5px);
          border-color: #c4a366;
        }

        .collectionAlbumImage {
          width: 100%;
          aspect-ratio: 4 / 3;
          padding: 14px;
          background: #f1eee7;
          overflow: hidden;
        }

        .collectionAlbumImage img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          transition: transform 0.5s ease;
        }

        .collectionAlbum:hover .collectionAlbumImage img {
          transform: scale(1.04);
        }

        .collectionAlbumInfo {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 22px;
        }

        .collectionAlbumInfo h3 {
          margin: 0 0 10px;
          color: #f5f1e8;
          font-family: Georgia, serif;
          font-size: 19px;
          font-weight: normal;
          line-height: 1.4;
        }

        .collectionAlbumInfo p {
          min-height: 42px;
          margin: 0 0 20px;
          color: #aaa49a;
          font-size: 12px;
          line-height: 1.7;
        }

        .collectionAlbumInfo span {
          margin-top: auto;
          color: #c4a366;
          font-size: 10px;
          font-weight: bold;
          letter-spacing: 1.5px;
        }
        .products {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
          max-width: 1150px;
          margin: auto;
        }

        .productCard {
          background: white;
        }

        .productImage {
          height: 290px;
          position: relative;
          background: #eae7e0;
          padding: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .productImage img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .tag {
          position: absolute;
          z-index: 1;
          top: 15px;
          left: 15px;
          background: #c4a366;
          color: #17140e;
          padding: 7px 9px;
          font-size: 8px;
          letter-spacing: 1px;
        }

        .productInfo {
          padding: 22px;
        }

        .productInfo h3 {
          font-family: Georgia, serif;
          letter-spacing: 2px;
          font-size: 19px;
        }

        .productInfo p {
          font-size: 12px;
          color: #77736b;
          min-height: 35px;
          line-height: 1.6;
        }

        .viewProductLink {
 display: inline-block;
 margin-top: 12px;
 color: #9b793e;
 font-size: 10px;
 font-weight: 700;
 letter-spacing: 1.5px;
 text-decoration: none;
 }

 .productBottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid #e8e5de;
          padding-top: 18px;
          gap: 8px;
        }

        .productBottom strong {
          font-family: Georgia, serif;
          font-size: 22px;
        }

        .orderButton {
          background: #171612;
          color: #c4a366;
          padding: 13px 22px;
          font-size: 10px;
          letter-spacing: 1.5px;
          font-weight: bold;
          border: 0;
        }

        .orderButton:hover {
          background: #c4a366;
          color: #171612;
        }

        .accessoryGrid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }

        .accessoryCard {
          background: white;
          padding: 15px;
          text-align: center;
        }

        .accessoryCard img {
          width: 100%;
          height: 190px;
          object-fit: contain;
        }

        .accessoryCard h3 {
          font-family: Georgia, serif;
          font-size: 15px;
        }

        .accessoryLink {
          display: inline-block;
          margin: 10px 0;
          font-size: 9px;
          letter-spacing: 1px;
          color: #8b6a31;
          font-weight: bold;
        }

        .gallerySection {
          padding: 90px 7%;
          background: #151411;
          color: #f5f1e8;
        }

        .gallerySection .sectionHeading > p:last-child {
          color: #aaa49a;
          max-width: 760px;
          margin-left: auto;
          margin-right: auto;
        }

        .galleryFilters {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
          margin: 35px auto 32px;
        }

        .galleryFilter {
          border: 1px solid #c4a36666;
          background: transparent;
          color: #d7c8a8;
          padding: 11px 18px;
          font: inherit;
          font-size: 12px;
          letter-spacing: 0.7px;
          cursor: pointer;
          transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease;
        }

        .galleryFilter:hover,
        .galleryFilter.active {
          background: #c4a366;
          border-color: #c4a366;
          color: #171510;
        }

        .galleryGrid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }

        .galleryItem {
          overflow: hidden;
          background: #201e19;
          border: 1px solid #c4a36633;
          border-radius: 5px;
          display: flex;
          flex-direction: column;
          min-width: 0;
          transition: border-color 0.3s ease, transform 0.3s ease;
        }

        .galleryItem:hover {
          border-color: #c4a366aa;
          transform: translateY(-4px);
        }

        .galleryImageFrame {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          aspect-ratio: 1 / 1;
          padding: 12px;
          background: #f4f0e8;
          overflow: hidden;
        }

        .galleryItem img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          transition: transform 0.5s ease;
        }

        .galleryItem:hover img {
          transform: scale(1.035);
        }

        .galleryCardInfo {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 17px;
        }

        .galleryAlbumLabel {
          color: #c4a366;
          font-size: 10px;
          font-weight: bold;
          letter-spacing: 1.1px;
          line-height: 1.5;
          text-transform: uppercase;
        }

        .galleryCardInfo h3 {
          color: #f5f1e8;
          font-family: Georgia, serif;
          font-size: 16px;
          font-weight: normal;
          line-height: 1.5;
          margin: 9px 0 16px;
        }

        .galleryEnquiryLink {
          align-self: stretch;
          text-align: center;
          padding: 12px 8px;
          margin: auto 0 0;
          line-height: 1.5;
          font-size: 10px;
        }

        .story {
          padding: 95px 20px;
          text-align: center;
          background:
            radial-gradient(ellipse at center, #54452c44, transparent 60%),
            #141412;
        }

        .story h2 {
          font-family: Georgia, serif;
          font-weight: normal;
          font-size: clamp(30px, 4vw, 48px);
          line-height: 1.3;
        }

        .story h2 span {
          color: #c4a366;
        }

        .story > p:not(.eyebrow) {
          max-width: 560px;
          margin: 25px auto 32px;
          color: #bcb8ae;
          font-size: 13px;
          line-height: 1.9;
        }

        .contactSection {
          padding: 85px 20px;
          text-align: center;
          background: #f1eee7;
          color: #171612;
        }

        .contactSection h2 {
          font-family: Georgia, serif;
          font-weight: normal;
          font-size: 36px;
          letter-spacing: 2px;
        }

        .contactSection > p:not(.eyebrow) {
          max-width: 550px;
          margin: 20px auto 30px;
          color: #77736b;
          font-size: 13px;
          line-height: 1.9;
        }

        .contactForm {
          width: 100%;
          max-width: 520px;
          margin: 30px auto;
          display: grid;
          gap: 12px;
          text-align: left;
        }

        .contactForm input,
        .contactForm textarea {
          width: 100%;
          padding: 15px;
          border: 1px solid #d4ccbd;
          background: white;
          color: #171612;
          outline-color: #c4a366;
          font-size: 13px;
        }

        .contactForm textarea {
          min-height: 120px;
          resize: vertical;
        }

        .contactForm .goldButton {
          justify-self: start;
          cursor: pointer;
        }

        .contactSmall {
          font-size: 11px !important;
        }

        footer {
          text-align: center;
          padding: 55px 20px 30px;
          background: #0b0b0a;
        }

        footer > p {
          color: #aaa49a;
          font-size: 12px;
        }

        .footerLinks {
          display: flex;
          justify-content: center;
          gap: 30px;
          margin: 30px 0;
          flex-wrap: wrap;
        }

        .footerLinks a {
          font-size: 9px;
          letter-spacing: 2px;
          color: #c4a366;
        }

        footer small {
          color: #777;
          font-size: 9px;
          letter-spacing: 1px;
        }

        .floatingBag {
          position: fixed;
          right: 22px;
          bottom: 22px;
          z-index: 20;
          background: #c4a366;
          color: #17140e;
          border: 0;
          padding: 15px 20px;
          font-size: 11px;
          font-weight: bold;
          letter-spacing: 1px;
          box-shadow: 0 4px 20px #0005;
        }

        .cartOverlay {
          position: fixed;
          inset: 0;
          z-index: 50;
          background: #000b;
          display: flex;
          justify-content: flex-end;
        }

        .cartDrawer {
          width: 100%;
          max-width: 500px;
          height: 100%;
          overflow-y: auto;
          background: #f1eee7;
          color: #171612;
          padding: 25px;
        }

        .cartHeader {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #ccc5b7;
          padding-bottom: 15px;
        }

        .cartHeader h2 {
          font-family: Georgia, serif;
          font-size: 21px;
          font-weight: normal;
        }

        .closeCart {
          background: none;
          border: 0;
          font-size: 32px;
          color: #171612;
        }

        .emptyCart {
          text-align: center;
          padding: 70px 15px;
          color: #77736b;
          line-height: 2;
        }

        .cartItems {
          padding-top: 15px;
        }

        .cartItem {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 18px 0;
          border-bottom: 1px solid #d9d3c7;
        }

        .cartItem > img {
          width: 85px;
          height: 85px;
          object-fit: contain;
          background: white;
        }

        .cartItemInfo {
          flex: 1;
        }

        .cartItemInfo h3 {
          font-size: 13px;
          margin: 0 0 5px;
        }

        .cartItemInfo p {
          color: #77736b;
          font-size: 11px;
          margin: 0 0 10px;
        }

        .cartItem > strong {
          font-size: 13px;
          white-space: nowrap;
        }

        .quantityControls {
          display: flex;
          align-items: center;
          gap: 13px;
        }

        .quantityControls button {
          width: 27px;
          height: 27px;
          background: #171612;
          color: #c4a366;
          border: 0;
        }

        .quantityControls span {
          font-size: 13px;
        }

        .removeItem {
          background: none;
          border: 0;
          color: #986b38;
          font-size: 9px;
          margin-top: 9px;
          padding: 0;
        }

        .cartForm {
          padding-top: 25px;
        }

        .cartForm h3 {
          font-family: Georgia, serif;
          font-size: 17px;
          font-weight: normal;
          letter-spacing: 1px;
        }

        .cartForm input,
        .cartForm textarea {
          width: 100%;
          padding: 13px;
          margin: 7px 0;
          border: 1px solid #d4ccbd;
          background: white;
          color: #171612;
          outline-color: #c4a366;
          font-size: 12px;
        }

        .cartForm textarea {
          min-height: 85px;
          resize: vertical;
        }

        .cartTotal {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid #ccc5b7;
          padding: 20px 0;
          margin-top: 12px;
          font-size: 14px;
        }

        .cartTotal strong {
          font-family: Georgia, serif;
          font-size: 25px;
        }

        .checkoutChoices {
          display: grid;
          gap: 12px;
        }

        .checkoutButton {
          width: 100%;
          padding: 17px;
          background: #c4a366;
          color: #17140e;
          border: 0;
          font-weight: bold;
          font-size: 11px;
          letter-spacing: 2px;
        }

        .checkoutButton:hover {
          background: #dfc48b;
        }

        .serviceChoiceButton {
          width: 100%;
          padding: 16px;
          background: #171612;
          color: #c4a366;
          border: 1px solid #c4a366;
          font-size: 11px;
          font-weight: bold;
          letter-spacing: 2px;
        }

        .serviceChoiceButton:hover {
          background: #30291e;
        }

        .serviceForm {
          margin-top: 22px;
          padding: 18px;
          background: #e7e2d8;
          border: 1px solid #c4a366;
        }

        .serviceForm h3 {
          font-family: Georgia, serif;
          font-size: 17px;
          font-weight: normal;
        }

        .serviceForm p {
          color: #77736b;
          font-size: 12px;
          line-height: 1.7;
        }

        .serviceForm input,
        .serviceForm textarea {
          width: 100%;
          padding: 13px;
          margin: 7px 0;
          border: 1px solid #d4ccbd;
          background: white;
          color: #171612;
          font-size: 12px;
        }

        .serviceForm textarea {
          min-height: 90px;
          resize: vertical;
        }

        .checkoutNote {
          color: #77736b;
          font-size: 10px;
          line-height: 1.7;
          text-align: center;
        }

        @media (max-width: 1050px) {
          .nav {
            gap: 10px;
          }

          .nav a {
            font-size: 9px;
          }
        }

        @media (max-width: 750px) {
          .announcement {
            padding: 9px 5px;
            font-size: 8px;
            letter-spacing: 1.3px;
          }

          .header {
            min-height: 68px;
            padding: 0 4%;
            gap: 10px;
          }

          .logo {
            font-size: 23px;
            letter-spacing: 3px;
          }

          .menuButton {
            display: block;
            padding: 5px;
          }

          .cartButton {
            padding: 10px 11px;
            font-size: 9px;
          }

          .nav {
            display: none;
            position: absolute;
            top: 68px;
            left: 0;
            right: 0;
            background: #171612;
            padding: 25px;
            flex-direction: column;
            gap: 22px;
            border-top: 1px solid #c4a36655;
            border-bottom: 1px solid #c4a366;
          }

          .nav.open {
            display: flex;
          }

          .nav a {
            font-size: 11px;
            letter-spacing: 1.5px;
          }

          .hero {
  grid-template-columns: 1fr;
  gap: 20px;
  min-height: 560px;
  padding: 65px 6% 55px;
  text-align: center;
  align-content: center;
  background:
    linear-gradient(
      180deg,
      rgba(0,0,0,0.48),
      rgba(0,0,0,0.38),
      rgba(0,0,0,0.72)
    ),
    url("/products/HEADER.jpg") center center / cover no-repeat;
  background-color: #11110f;
}
          .hero h1 {
            font-size: clamp(34px, 9vw, 48px);
          }

          .heroText {
            margin: 0 auto 25px;
            font-size: 13px;
          }

          .heroImage img {
            max-height: 300px;
          }

          .heroImage p {
            font-size: 8px;
            letter-spacing: 2px;
          }

          .benefits {
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
            padding: 25px 4%;
          }

          .benefits span {
            font-size: 21px;
          }

          .benefits h3 {
            font-size: 8px;
            line-height: 1.5;
            letter-spacing: 1px;
          }

          .benefits p {
            font-size: 10px;
            line-height: 1.5;
          }

          .collection,
          .accessories,
          .gallerySection {
            padding: 55px 4%;
            background: #11110f;
            color: #f5f1e8;
          }

          .sectionHeading {
            margin-bottom: 27px;
          }

          .sectionHeading h2 {
            font-size: 26px;
            line-height: 1.3;
            color: #f5f1e8;
          }

          .sectionHeading > p:last-child {
            color: #aaa49a;
            line-height: 1.7;
          }
.collectionAlbums {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.collectionAlbumImage {
  aspect-ratio: 1 / 1;
  padding: 7px;
}

.collectionAlbumInfo {
  padding: 12px 10px;
}

.collectionAlbumInfo h3 {
  font-size: 13px;
  line-height: 1.4;
}

.collectionAlbumInfo p {
  min-height: 55px;
  font-size: 10px;
  line-height: 1.5;
  margin-bottom: 14px;
}

.collectionAlbumInfo span {
  font-size: 8px;
  letter-spacing: 0.7px;
}
          .products {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
            max-width: 100%;
          }

          .productCard {
            min-width: 0;
            background: #1d1c18;
            border: 1px solid #c4a36655;
          }

          .productImage {
            height: 165px;
            padding: 8px;
            background: #24221d;
          }

          .productImage img {
            width: 100%;
            height: 100%;
            object-fit: contain;
          }

          .tag {
            top: 7px;
            left: 7px;
            padding: 5px 6px;
            font-size: 6px;
            letter-spacing: 0.5px;
          }

          .productInfo {
            padding: 12px 10px;
          }

          .productInfo h3 {
            font-size: 13px;
            line-height: 1.4;
            letter-spacing: 0.8px;
            color: #f5f1e8;
          }

          .productInfo p {
            min-height: 48px;
            font-size: 10px;
            line-height: 1.5;
            color: #aaa49a;
          }

          .productBottom {
            padding-top: 12px;
            flex-wrap: wrap;
            gap: 8px;
          }

          .productBottom strong {
            font-size: 18px;
            color: #c4a366;
          }

          .orderButton {
            padding: 10px 12px;
            font-size: 9px;
            letter-spacing: 1px;
          }

          .accessoryGrid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }

          .accessoryCard {
            padding: 12px;
            background: #1d1c18;
            color: #f5f1e8;
            border: 1px solid #c4a36655;
          }

          .accessoryCard img {
            height: 145px;
            object-fit: contain;
          }

          .accessoryCard h3 {
            font-size: 13px;
            color: #f5f1e8;
          }

          .galleryFilters {
            justify-content: flex-start;
            flex-wrap: nowrap;
            overflow-x: auto;
            overflow-y: hidden;
            padding: 0 0 10px;
            margin: 25px 0;
            scrollbar-width: thin;
          }

          .galleryFilter {
            flex: 0 0 auto;
            padding: 10px 13px;
            font-size: 10px;
            white-space: nowrap;
          }

          .galleryGrid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }

          .galleryItem {
            min-width: 0;
          }

          .galleryImageFrame {
            padding: 6px;
          }

          .galleryCardInfo {
            padding: 10px 9px;
          }

          .galleryAlbumLabel {
            font-size: 8px;
            letter-spacing: 0.6px;
          }

          .galleryCardInfo h3 {
            font-size: 12px;
            line-height: 1.4;
            margin: 7px 0 12px;
          }

          .galleryEnquiryLink {
            font-size: 8px;
            padding: 10px 5px;
          }

          .story {
            padding: 65px 7%;
          }

          .story h2 {
            font-size: 29px;
          }

          .story > p:not(.eyebrow) {
            font-size: 12px;
          }

          .contactSection {
            padding: 60px 6%;
            background: #11110f;
            color: #f5f1e8;
          }

          .contactSection h2 {
            font-size: 28px;
          }

          .contactSection > p:not(.eyebrow) {
            color: #aaa49a;
          }

          .contactForm input,
          .contactForm textarea {
            background: #1d1c18;
            color: #f5f1e8;
            border-color: #c4a36666;
          }

          .contactForm input::placeholder,
          .contactForm textarea::placeholder {
            color: #aaa49a;
          }

          .cartDrawer {
            padding: 18px;
          }

          .cartItem {
            gap: 9px;
          }

          .cartItem > img {
            width: 65px;
            height: 65px;
          }

          .floatingBag {
            right: 12px;
            bottom: 12px;
            padding: 13px 16px;
          }

          .footerLinks {
            gap: 18px;
          }
        }

        @media (max-width: 380px) {
          .products {
            gap: 8px;
          }

          .productImage {
            height: 140px;
          }

          .productInfo {
            padding: 10px 8px;
          }

          .productInfo h3 {
            font-size: 12px;
          }

          .productBottom strong {
            font-size: 16px;
          }

          .orderButton {
            padding: 9px 10px;
          }

          .accessoryGrid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .accessoryCard img {
            height: 120px;
          }
        }
      `}</style>
    </main>
  );
}

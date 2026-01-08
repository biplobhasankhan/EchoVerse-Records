// Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle")
const mobileMenu = document.getElementById("mobileMenu")

menuToggle.addEventListener("click", () => {
  mobileMenu.classList.toggle("active")
})

// Close mobile menu when link is clicked
const mobileLinks = mobileMenu.querySelectorAll("a")
mobileLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("active")
  })
})

// Smooth scroll helper
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId)
  if (section) {
    section.scrollIntoView({ behavior: "smooth" })
  }
}

// Contact Form Handler
const contactForm = document.getElementById("contactForm")
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const name = contactForm.querySelector('input[type="text"]').value
    const email = contactForm.querySelector('input[type="email"]').value
    const purpose = contactForm.querySelector("select").value
    const message = contactForm.querySelector("textarea").value

    if (name && email && purpose && message) {
      alert("Thank you for reaching out! We will contact you soon.")
      contactForm.reset()
    } else {
      alert("Please fill out all fields")
    }
  })
}

// Smooth scroll enhancement for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href")
    if (href !== "#" && document.querySelector(href)) {
      e.preventDefault()
      document.querySelector(href).scrollIntoView({
        behavior: "smooth",
      })
    }
  })
})

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe all cards
document.querySelectorAll(".artist-card, .genre-card, .benefit-card, .floating-card").forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(20px)"
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
  observer.observe(el)
})

// Navbar scroll effect
let lastScroll = 0
const navbar = document.querySelector(".navbar")

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  if (currentScroll > 100) {
    navbar.style.boxShadow = "0 10px 30px rgba(0, 212, 255, 0.1)"
  } else {
    navbar.style.boxShadow = "none"
  }

  lastScroll = currentScroll
})

// Parallax effect for hero section
const hero = document.querySelector(".hero")
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  if (hero) {
    hero.style.backgroundPosition = `0 ${scrolled * 0.5}px`
  }
})

// Animate numbers on scroll
const animateNumbers = () => {
  const statItems = document.querySelectorAll(".stat-item h4")

  statItems.forEach((item) => {
    const startValue = 0
    const endValue = Number.parseInt(item.textContent.replace(/\D/g, "")) || 0
    const duration = 2000
    const startTime = Date.now()

    const animate = () => {
      const currentTime = Date.now() - startTime
      const progress = Math.min(currentTime / duration, 1)

      if (!isNaN(endValue)) {
        const current = Math.floor(startValue + (endValue - startValue) * progress)
        if (item.textContent.includes("1M")) {
          item.textContent = current + "M+"
        } else if (item.textContent.includes("+")) {
          item.textContent = current + "+"
        } else {
          item.textContent = current
        }
      }

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    const elementObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animate()
        elementObserver.unobserve(item)
      }
    })

    elementObserver.observe(item)
  })
}

window.addEventListener("load", animateNumbers)

// Interactive glow effect on mouse move
document.addEventListener("mousemove", (e) => {
  const x = e.clientX
  const y = e.clientY

  document.querySelectorAll(".artist-card, .genre-card, .benefit-card").forEach((card) => {
    const rect = card.getBoundingClientRect()
    const cardX = rect.left + rect.width / 2
    const cardY = rect.top + rect.height / 2

    const distance = Math.sqrt(Math.pow(x - cardX, 2) + Math.pow(y - cardY, 2))

    if (distance < 200) {
      card.style.boxShadow = `0 0 ${Math.max(20 - distance / 10, 0)}px rgba(0, 212, 255, 0.5)`
    }
  })
})

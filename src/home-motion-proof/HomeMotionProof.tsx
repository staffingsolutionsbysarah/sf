import { useEffect, useRef, type CSSProperties, type MouseEvent } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import homePlate from '../../outputs/site-frame/LOCKED_DIRECTION/source/home-plate-v2.png'
import mobilePlate from '../../outputs/site-frame/LOCKED_DIRECTION/source/mobile-native-plate-v2.png'
import sarahPortrait from '../imports/sarah-fell.jpg'
import protectedLogo from '../imports/logo.svg'
import { HOME_MOTION } from './motion-config'
import './home-motion-proof.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)
ScrollTrigger.config({ ignoreMobileResize: true })

type HomeMotionProofProps = {
  active: boolean
  onNavigate: (route: 'candidates' | 'employers') => void
}

const plateStyle = {
  '--home-plate': `url(${homePlate})`,
  '--home-mobile-plate': `url(${mobilePlate})`,
} as CSSProperties

export function HomeMotionProof({ active, onNavigate }: HomeMotionProofProps) {
  const root = useRef<HTMLElement>(null)

  const handleRoute = (
    event: MouseEvent<HTMLAnchorElement>,
    route: 'candidates' | 'employers',
  ) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey
    ) {
      return
    }

    event.preventDefault()
    onNavigate(route)
  }

  useEffect(() => {
    if (!active) return
    let cancelled = false
    const assets = [homePlate, mobilePlate, sarahPortrait, protectedLogo].map((src) => {
      const image = new Image()
      image.src = src
      return image.decode().catch(() => undefined)
    })

    const fontsReady = document.fonts?.ready ?? Promise.resolve()

    void Promise.all([fontsReady, ...assets]).then(() => {
      if (!cancelled) ScrollTrigger.refresh()
    })

    return () => {
      cancelled = true
    }
  }, [active])

  useGSAP(
    () => {
      if (!active || !root.current) return

      const select = gsap.utils.selector(root)
      const media = gsap.matchMedia()

      const buildTimeline = (mobile: boolean) => {
        const stage = select('[data-proof-stage]')[0]
        const world = select('[data-proof-world]')[0]
        const workingCopy = select('[data-working-copy]')[0]
        const workingMedia = select('[data-working-media]')[0]
        const workingAtmosphere = select('[data-working-atmosphere]')[0]
        const workingMidground = select('[data-working-midground]')[0]
        const lightField = select('[data-light-field]')[0]
        const threshold = select('[data-threshold]')[0]
        const occluder = select('[data-occluder]')[0]
        const decisionScene = select('[data-decision-scene]')[0]
        const decisionCopy = select('[data-decision-copy]')[0]
        const decisionMedia = select('[data-decision-media]')[0]
        const employerPlane = select('[data-employer-plane]')[0]
        const candidatePlane = select('[data-candidate-plane]')[0]
        const routeRail = select('[data-route-rail]')[0]
        const continuation = select('[data-continuation]')[0]
        const processScene = select('[data-process-scene]')[0]
        const processCopy = select('[data-process-copy]')[0]
        const processTrack = select('[data-process-track]')[0]
        const processStations = select('[data-process-station]')
        const processForeground = select('[data-process-foreground]')[0]
        const processHandoff = select('[data-process-handoff]')[0]
        const marketsScene = select('[data-markets-scene]')[0]
        const marketsCopy = select('[data-markets-copy]')[0]
        const marketRoomsWrap = select('[data-market-rooms]')[0]
        const marketRooms = select('[data-market-room]')
        const marketLabels = select('[data-market-label]')
        const resolution = select('[data-resolution]')[0]
        const sarahScene = select('[data-sarah-scene]')[0]
        const sarahCopy = select('[data-sarah-copy]')[0]
        const sarahPortraitLayer = select('[data-sarah-portrait]')[0]
        const placementScene = select('[data-placement-scene]')[0]
        const placementCopy = select('[data-placement-copy]')[0]
        const placementMedia = select('[data-placement-media]')[0]
        const placementEvidence = select('[data-placement-evidence]')[0]
        const markScene = select('[data-mark-scene]')[0]
        const markCopy = select('[data-mark-copy]')[0]
        const protectedMark = select('[data-protected-mark]')[0]
        const markLight = select('[data-mark-light]')[0]
        const finalScene = select('[data-final-scene]')[0]
        const finalCopy = select('[data-final-copy]')[0]
        const finalRoutes = select('[data-final-routes]')[0]
        const finalLight = select('[data-final-light]')[0]
        const finalThresholds = select('[data-final-threshold]')
        const requiredTargets = [
          stage,
          world,
          workingCopy,
          workingMedia,
          workingAtmosphere,
          workingMidground,
          lightField,
          threshold,
          occluder,
          decisionScene,
          decisionCopy,
          decisionMedia,
          employerPlane,
          candidatePlane,
          routeRail,
          continuation,
          processScene,
          processCopy,
          processTrack,
          processForeground,
          processHandoff,
          marketsScene,
          marketsCopy,
          marketRoomsWrap,
          resolution,
          sarahScene,
          sarahCopy,
          sarahPortraitLayer,
          placementScene,
          placementCopy,
          placementMedia,
          placementEvidence,
          markScene,
          markCopy,
          protectedMark,
          markLight,
          finalScene,
          finalCopy,
          finalRoutes,
          finalLight,
        ]

        if (
          requiredTargets.some((target) => !target) ||
          processStations.length !== HOME_MOTION.process.stations.length ||
          marketRooms.length !== HOME_MOTION.markets.rooms.length ||
          marketLabels.length !== HOME_MOTION.markets.rooms.length ||
          finalThresholds.length !== 2
        ) {
          return
        }

        const lateralTravel = mobile
          ? HOME_MOTION.mobileLateralTravel
          : HOME_MOTION.desktopLateralTravel

        gsap.set(world, { xPercent: 0 })
        gsap.set(decisionCopy, { autoAlpha: 0, xPercent: mobile ? 10 : 18 })
        gsap.set(routeRail, { autoAlpha: 0, xPercent: mobile ? 8 : 14 })
        gsap.set(decisionScene, {
          autoAlpha: 0,
          xPercent: -(100 - lateralTravel),
          zIndex: 1,
        })
        gsap.set(occluder, {
          autoAlpha: 0,
          xPercent: 130,
          scaleX: 0.55,
          transformOrigin: 'center',
        })
        gsap.set(employerPlane, {
          autoAlpha: 0.92,
          scale: mobile ? 1.035 : 1.065,
          xPercent: mobile ? 2 : 5,
          backgroundPosition: mobile
            ? HOME_MOTION.platePositions.mobileEmployer
            : HOME_MOTION.platePositions.desktopEmployer,
          clipPath: mobile
            ? 'polygon(0 0, 100% 0, 100% 54%, 0 62%)'
            : 'polygon(0 0, 58% 0, 66% 100%, 0 100%)',
        })
        gsap.set(candidatePlane, {
          autoAlpha: 0.08,
          scale: mobile ? 1.015 : 1.035,
          xPercent: lateralTravel,
          backgroundPosition: mobile
            ? HOME_MOTION.platePositions.mobileCandidate
            : HOME_MOTION.platePositions.desktopCandidate,
          clipPath: mobile
            ? 'polygon(0 48%, 100% 40%, 100% 100%, 0 100%)'
            : 'polygon(43% 0, 100% 0, 100% 100%, 34% 100%)',
        })
        gsap.set(continuation, {
          autoAlpha: 0,
          position: 'absolute',
          inset: 0,
        })
        gsap.set(processScene, {
          autoAlpha: 0,
          xPercent: mobile ? 12 : 34,
        })
        gsap.set(processCopy, {
          autoAlpha: 0,
          xPercent: mobile ? 7 : 14,
        })
        gsap.set(processTrack, { xPercent: mobile ? 10 : 24 })
        gsap.set(processStations, {
          autoAlpha: 0.34,
          xPercent: (index) => index * (mobile ? 5 : 11),
        })
        gsap.set(processForeground, {
          xPercent: mobile ? 34 : 70,
          scaleX: 0.7,
          transformOrigin: 'center',
        })
        gsap.set(processHandoff, {
          autoAlpha: 0,
          xPercent: 95,
          scaleX: 0.45,
          transformOrigin: 'center',
        })
        gsap.set(marketsScene, {
          autoAlpha: 0,
          xPercent: -(100 - (mobile ? 12 : 32)),
          zIndex: 2,
        })
        gsap.set(marketsCopy, {
          autoAlpha: 0,
          xPercent: mobile ? 7 : 14,
        })
        gsap.set(marketRooms, {
          autoAlpha: 0.18,
          xPercent: (index) => (index + 1) * (mobile ? 7 : 14),
          scale: mobile ? 1.03 : 1.08,
        })
        gsap.set(marketLabels, {
          autoAlpha: 0,
          xPercent: mobile ? 7 : 12,
        })
        gsap.set(marketRoomsWrap, {
          position: 'absolute',
          inset: 0,
          display: 'flex',
        })
        gsap.set(resolution, {
          autoAlpha: 0,
          position: 'absolute',
          inset: 0,
        })
        gsap.set([sarahScene, placementScene, markScene, finalScene], {
          autoAlpha: 0,
          position: 'absolute',
          inset: 0,
        })
        gsap.set(sarahScene, { xPercent: mobile ? 10 : 26 })
        gsap.set(sarahCopy, {
          autoAlpha: 0,
          xPercent: mobile ? 6 : 11,
        })
        gsap.set(sarahPortraitLayer, {
          xPercent: mobile ? 4 : 8,
          scale: mobile ? 1.025 : 1.055,
        })
        gsap.set(placementScene, { xPercent: mobile ? 10 : 24 })
        gsap.set(placementCopy, {
          autoAlpha: 0,
          xPercent: mobile ? 6 : 11,
        })
        gsap.set(placementMedia, {
          scale: mobile ? 1.075 : 1.14,
          xPercent: mobile ? 4 : 8,
        })
        gsap.set(placementEvidence, {
          autoAlpha: 0.2,
          xPercent: mobile ? 12 : 28,
          scaleX: 0.72,
          transformOrigin: 'center',
        })
        gsap.set(markCopy, {
          autoAlpha: 0,
          xPercent: mobile ? 5 : 10,
        })
        gsap.set(protectedMark, {
          autoAlpha: 0,
          scale: mobile ? 0.94 : 0.9,
          rotateY: mobile ? -7 : -12,
          transformPerspective: 1200,
          transformOrigin: 'center',
        })
        gsap.set(markLight, {
          autoAlpha: 0,
          scaleX: 0.18,
          transformOrigin: 'center',
        })
        gsap.set(finalCopy, {
          autoAlpha: 0,
          xPercent: mobile ? 6 : 11,
        })
        gsap.set(finalRoutes, {
          autoAlpha: 0,
          xPercent: mobile ? 7 : 13,
        })
        gsap.set(finalLight, {
          autoAlpha: 0,
          scaleX: 0.15,
          transformOrigin: 'center',
        })
        gsap.set(finalThresholds, {
          xPercent: (index) => (index === 0 ? -85 : 85),
        })

        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () =>
              `+=${
                window.innerHeight *
                (mobile
                  ? HOME_MOTION.mobileDistance
                  : HOME_MOTION.desktopDistance)
              }`,
            pin: stage,
            pinSpacing: true,
            scrub: mobile
              ? HOME_MOTION.mobileScrub
              : HOME_MOTION.desktopScrub,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })

        timeline
          .to(
            workingMedia,
            {
              scale: mobile ? 1.065 : 1.145,
              xPercent: mobile ? -4 : -9,
              duration: 0.28,
            },
            HOME_MOTION.timing.holdEnd,
          )
          .to(
            workingAtmosphere,
            {
              scale: mobile ? 1.025 : 1.045,
              xPercent: mobile ? -1.5 : -3,
              duration: 0.3,
            },
            HOME_MOTION.timing.holdEnd,
          )
          .to(
            workingMidground,
            {
              scale: mobile ? 1.08 : 1.18,
              xPercent: mobile ? -6 : -14,
              duration: 0.28,
            },
            HOME_MOTION.timing.thresholdPush,
          )
          .to(
            lightField,
            {
              xPercent: mobile ? -4 : -9,
              scale: mobile ? 1.02 : 1.055,
              duration: 0.26,
            },
            HOME_MOTION.timing.thresholdPush,
          )
          .to(
            threshold,
            {
              xPercent: mobile ? -185 : -260,
              scaleX: mobile ? 2.1 : 3.35,
              duration: 0.3,
            },
            HOME_MOTION.timing.thresholdPush,
          )
          .to(
            workingCopy,
            {
              autoAlpha: 0,
              xPercent: mobile ? -7 : -13,
              duration: 0.15,
            },
            HOME_MOTION.timing.occlusionStart,
          )
          .to(
            occluder,
            {
              autoAlpha: 1,
              xPercent: -12,
              scaleX: mobile ? 1.15 : 1.45,
              duration: 0.16,
            },
            HOME_MOTION.timing.occlusionStart,
          )
          .to(
            [workingAtmosphere, workingMidground],
            {
              autoAlpha: 0,
              duration: 0.18,
            },
            0.34,
          )
          .to(
            decisionScene,
            {
              autoAlpha: 1,
              duration: 0.14,
            },
            HOME_MOTION.timing.lateralTravel,
          )
          .to(
            decisionScene,
            {
              xPercent: -100,
              duration: mobile ? 0.32 : 0.4,
            },
            HOME_MOTION.timing.lateralTravel,
          )
          .to(
            occluder,
            {
              autoAlpha: 0,
              xPercent: -190,
              scaleX: 0.7,
              duration: 0.2,
            },
            0.45,
          )
          .to(
            decisionMedia,
            {
              autoAlpha: 0.28,
              scale: mobile ? 1.025 : 1.055,
              xPercent: mobile ? -2 : -5,
              duration: 0.34,
            },
            HOME_MOTION.timing.lateralTravel,
          )
          .to(
            employerPlane,
            {
              autoAlpha: 0.28,
              scale: 1.01,
              xPercent: mobile ? -4 : -8,
              duration: 0.25,
            },
            HOME_MOTION.timing.focalShift,
          )
          .to(
            candidatePlane,
            {
              autoAlpha: 0.98,
              scale: mobile ? 1.045 : 1.075,
              xPercent: 0,
              duration: 0.27,
            },
            HOME_MOTION.timing.focalShift,
          )
          .to(
            decisionCopy,
            { autoAlpha: 1, xPercent: 0, duration: 0.24 },
            HOME_MOTION.timing.decisionCopy,
          )
          .to(
            routeRail,
            { autoAlpha: 1, xPercent: 0, duration: 0.2 },
            HOME_MOTION.timing.routeActions,
          )
          .to(
            employerPlane,
            {
              autoAlpha: 0.72,
              scale: mobile ? 1.01 : 1.03,
              xPercent: 0,
              duration: 0.12,
            },
            HOME_MOTION.timing.settle,
          )
          .to(
            resolution,
            { autoAlpha: 1, duration: 0.01 },
            HOME_MOTION.timing.sarahEnter,
          )
          .to(
            [marketsCopy, marketLabels],
            {
              autoAlpha: 0,
              xPercent: mobile ? -6 : -11,
              duration: 0.15,
            },
            HOME_MOTION.timing.sarahEnter,
          )
          .to(
            marketsScene,
            {
              autoAlpha: 0,
              xPercent: -(100 + (mobile ? 10 : 26)),
              duration: mobile ? 0.3 : 0.4,
            },
            HOME_MOTION.timing.sarahEnter,
          )
          .to(
            sarahScene,
            {
              autoAlpha: 1,
              xPercent: 0,
              duration: mobile ? 0.3 : 0.4,
            },
            HOME_MOTION.timing.sarahEnter,
          )
          .to(
            sarahCopy,
            { autoAlpha: 1, xPercent: 0, duration: 0.2 },
            HOME_MOTION.timing.sarahCopy,
          )
          .to(
            sarahPortraitLayer,
            {
              xPercent: mobile ? -2 : -5,
              scale: mobile ? 1.045 : 1.075,
              duration: 0.46,
            },
            HOME_MOTION.timing.sarahPush,
          )
          .to(
            sarahCopy,
            {
              autoAlpha: 0,
              xPercent: mobile ? -6 : -10,
              duration: 0.14,
            },
            HOME_MOTION.timing.placementEnter,
          )
          .to(
            sarahScene,
            {
              autoAlpha: 0,
              xPercent: mobile ? -10 : -24,
              duration: mobile ? 0.28 : 0.36,
            },
            HOME_MOTION.timing.placementEnter,
          )
          .to(
            placementScene,
            {
              autoAlpha: 1,
              xPercent: 0,
              duration: mobile ? 0.3 : 0.38,
            },
            HOME_MOTION.timing.placementEnter,
          )
          .to(
            placementCopy,
            { autoAlpha: 1, xPercent: 0, duration: 0.19 },
            HOME_MOTION.timing.placementEvidence,
          )
          .to(
            placementMedia,
            {
              scale: mobile ? 1.025 : 1.055,
              xPercent: mobile ? -2 : -5,
              duration: 0.34,
            },
            HOME_MOTION.timing.placementEvidence,
          )
          .to(
            placementEvidence,
            {
              autoAlpha: 0.92,
              xPercent: 0,
              scaleX: 1,
              duration: 0.3,
            },
            HOME_MOTION.timing.placementEvidence,
          )
          .to(
            [placementMedia, placementEvidence],
            {
              scale: 1,
              duration: 0.14,
            },
            HOME_MOTION.timing.placementSettle,
          )
          .to(
            placementCopy,
            {
              autoAlpha: 0,
              xPercent: mobile ? -5 : -9,
              duration: 0.14,
            },
            HOME_MOTION.timing.markEnter,
          )
          .to(
            placementScene,
            {
              autoAlpha: 0,
              scale: mobile ? 1.035 : 1.07,
              duration: 0.34,
            },
            HOME_MOTION.timing.markEnter,
          )
          .to(
            markScene,
            { autoAlpha: 1, duration: 0.28 },
            HOME_MOTION.timing.markEnter,
          )
          .to(
            protectedMark,
            {
              autoAlpha: 1,
              scale: 1,
              rotateY: 0,
              duration: 0.36,
            },
            HOME_MOTION.timing.markBuild,
          )
          .to(
            markCopy,
            { autoAlpha: 1, xPercent: 0, duration: 0.2 },
            HOME_MOTION.timing.markBuild,
          )
          .to(
            markLight,
            {
              autoAlpha: 0.86,
              scaleX: 1,
              duration: 0.34,
            },
            HOME_MOTION.timing.markLight,
          )
          .to(
            markCopy,
            {
              autoAlpha: 0,
              xPercent: mobile ? -5 : -9,
              duration: 0.14,
            },
            HOME_MOTION.timing.finalEnter,
          )
          .to(
            finalScene,
            { autoAlpha: 1, duration: 0.24 },
            HOME_MOTION.timing.finalEnter,
          )
          .to(
            finalThresholds,
            {
              xPercent: (index) => (index === 0 ? -16 : 16),
              duration: 0.38,
            },
            HOME_MOTION.timing.finalEnter,
          )
          .to(
            finalLight,
            {
              autoAlpha: 0.82,
              scaleX: 1,
              duration: 0.34,
            },
            HOME_MOTION.timing.finalEnter,
          )
          .to(
            finalCopy,
            { autoAlpha: 1, xPercent: 0, duration: 0.2 },
            HOME_MOTION.timing.finalRoutes,
          )
          .to(
            finalRoutes,
            { autoAlpha: 1, xPercent: 0, duration: 0.2 },
            HOME_MOTION.timing.finalRoutes,
          )
          .to(
            [protectedMark, finalLight],
            {
              scale: 1,
              duration: 0.16,
            },
            HOME_MOTION.timing.finalSettle,
          )
          .to(
            continuation,
            { autoAlpha: 1, duration: 0.01 },
            HOME_MOTION.timing.processEnter,
          )
          .to(
            [decisionCopy, routeRail],
            {
              autoAlpha: 0,
              xPercent: mobile ? -8 : -14,
              duration: 0.16,
            },
            HOME_MOTION.timing.processEnter,
          )
          .to(
            decisionScene,
            {
              autoAlpha: 0,
              xPercent: -(100 + (mobile ? 10 : 34)),
              duration: mobile ? 0.3 : 0.4,
            },
            HOME_MOTION.timing.processEnter,
          )
          .to(
            processScene,
            {
              autoAlpha: 1,
              xPercent: 0,
              duration: mobile ? 0.3 : 0.4,
            },
            HOME_MOTION.timing.processEnter,
          )
          .to(
            processCopy,
            { autoAlpha: 1, xPercent: 0, duration: 0.2 },
            HOME_MOTION.timing.processCopy,
          )
          .to(
            processTrack,
            {
              xPercent: mobile ? -16 : -38,
              duration: 0.58,
            },
            HOME_MOTION.timing.processTrack,
          )
          .to(
            processStations,
            {
              autoAlpha: 1,
              xPercent: (index) => index * (mobile ? -3 : -7),
              duration: 0.46,
              stagger: 0.035,
            },
            HOME_MOTION.timing.processTrack,
          )
          .to(
            processForeground,
            {
              xPercent: mobile ? -95 : -165,
              scaleX: mobile ? 1.05 : 1.35,
              duration: 0.54,
            },
            HOME_MOTION.timing.processTrack,
          )
          .to(
            processCopy,
            {
              autoAlpha: 0,
              xPercent: mobile ? -7 : -12,
              duration: 0.14,
            },
            HOME_MOTION.timing.processHandoff,
          )
          .to(
            processHandoff,
            {
              autoAlpha: 1,
              xPercent: -12,
              scaleX: mobile ? 1.1 : 1.5,
              duration: 0.17,
            },
            HOME_MOTION.timing.processHandoff,
          )
          .to(
            processScene,
            {
              autoAlpha: 0,
              xPercent: mobile ? -12 : -32,
              duration: mobile ? 0.28 : 0.38,
            },
            HOME_MOTION.timing.marketsEnter,
          )
          .to(
            marketsScene,
            {
              autoAlpha: 1,
              xPercent: -100,
              duration: mobile ? 0.3 : 0.4,
            },
            HOME_MOTION.timing.marketsEnter,
          )
          .to(
            processHandoff,
            {
              autoAlpha: 0,
              xPercent: -190,
              scaleX: 0.7,
              duration: 0.2,
            },
            HOME_MOTION.timing.marketsEnter + 0.08,
          )
          .to(
            marketRooms,
            {
              autoAlpha: 0.9,
              xPercent: (index) => index * (mobile ? -5 : -12),
              scale: mobile ? 1.015 : 1.045,
              duration: 0.5,
              stagger: 0.055,
            },
            HOME_MOTION.timing.marketsTravel,
          )
          .to(
            marketsCopy,
            { autoAlpha: 1, xPercent: 0, duration: 0.22 },
            HOME_MOTION.timing.marketsCopy,
          )
          .to(
            marketLabels,
            {
              autoAlpha: 1,
              xPercent: 0,
              duration: 0.2,
              stagger: 0.04,
            },
            HOME_MOTION.timing.marketsCopy + 0.08,
          )
          .to(
            marketRooms,
            {
              scale: 1,
              duration: 0.16,
            },
            HOME_MOTION.timing.marketsSettle,
          )
          .to(
            candidatePlane,
            {
              autoAlpha: 0.86,
              scale: mobile ? 1.015 : 1.035,
              duration: 0.12,
            },
            HOME_MOTION.timing.settle,
          )
      }

      media.add(
        '(min-width: 769px) and (prefers-reduced-motion: no-preference)',
        () => buildTimeline(false),
      )
      media.add(
        '(max-width: 768px) and (prefers-reduced-motion: no-preference)',
        () => buildTimeline(true),
      )
      media.add('(prefers-reduced-motion: reduce)', () => {
        const reducedMobile = window.matchMedia('(max-width: 768px)').matches
        const reducedEmployer = select('[data-employer-plane]')[0]
        const reducedCandidate = select('[data-candidate-plane]')[0]
        const reducedContinuation = select('[data-continuation]')[0]
        const reducedResolution = select('[data-resolution]')[0]
        const reducedMarketRooms = select('[data-market-rooms]')[0]
        const reducedScenes = [
          reducedResolution,
          select('[data-sarah-scene]')[0],
          select('[data-placement-scene]')[0],
          select('[data-mark-scene]')[0],
          select('[data-final-scene]')[0],
        ].filter(Boolean)
        const reducedTargets = [
            select('[data-proof-world]')[0],
            select('[data-working-copy]')[0],
            select('[data-working-media]')[0],
            select('[data-working-atmosphere]')[0],
            select('[data-working-midground]')[0],
            select('[data-light-field]')[0],
            select('[data-threshold]')[0],
            select('[data-decision-scene]')[0],
            select('[data-decision-media]')[0],
            select('[data-employer-plane]')[0],
            select('[data-candidate-plane]')[0],
            select('[data-decision-copy]')[0],
            select('[data-route-rail]')[0],
            select('[data-continuation]')[0],
            select('[data-process-scene]')[0],
            select('[data-process-copy]')[0],
            select('[data-process-track]')[0],
            ...select('[data-process-station]'),
            select('[data-process-foreground]')[0],
            select('[data-process-handoff]')[0],
            select('[data-markets-scene]')[0],
            select('[data-markets-copy]')[0],
            select('[data-market-rooms]')[0],
            ...select('[data-market-room]'),
            ...select('[data-market-label]'),
            select('[data-resolution]')[0],
            select('[data-sarah-scene]')[0],
            select('[data-sarah-copy]')[0],
            select('[data-sarah-portrait]')[0],
            select('[data-placement-scene]')[0],
            select('[data-placement-copy]')[0],
            select('[data-placement-media]')[0],
            select('[data-placement-evidence]')[0],
            select('[data-mark-scene]')[0],
            select('[data-mark-copy]')[0],
            select('[data-protected-mark]')[0],
            select('[data-mark-light]')[0],
            select('[data-final-scene]')[0],
            select('[data-final-copy]')[0],
            select('[data-final-routes]')[0],
            select('[data-final-light]')[0],
            ...select('[data-final-threshold]'),
        ].filter(Boolean)
        const reducedDecor = [
            select('[data-occluder]')[0],
            select('[data-process-foreground]')[0],
            select('[data-process-handoff]')[0],
            select('[data-placement-evidence]')[0],
            select('[data-mark-light]')[0],
            select('[data-final-light]')[0],
            ...select('[data-final-threshold]'),
        ].filter(Boolean)

        if (reducedTargets.length) {
          gsap.set(reducedTargets, {
            clearProps: 'opacity,transform,visibility',
          })
        }
        if (reducedContinuation) {
          gsap.set(reducedContinuation, {
            clearProps: 'position,inset,top,right,bottom,left',
          })
        }
        if (reducedScenes.length) {
          gsap.set(reducedScenes, {
            clearProps: 'position,inset,top,right,bottom,left',
          })
        }
        if (reducedMarketRooms) {
          gsap.set(reducedMarketRooms, {
            position: 'relative',
            inset: 'auto',
            display: 'flex',
            flexDirection: reducedMobile ? 'column' : 'row',
          })
        }
        if (reducedEmployer) {
          gsap.set(reducedEmployer, {
            backgroundPosition: reducedMobile
              ? HOME_MOTION.platePositions.mobileEmployer
              : HOME_MOTION.platePositions.desktopEmployer,
            clipPath: reducedMobile
              ? 'polygon(0 0, 100% 0, 100% 54%, 0 62%)'
              : 'polygon(0 0, 58% 0, 66% 100%, 0 100%)',
          })
        }
        if (reducedCandidate) {
          gsap.set(reducedCandidate, {
            backgroundPosition: reducedMobile
              ? HOME_MOTION.platePositions.mobileCandidate
              : HOME_MOTION.platePositions.desktopCandidate,
            clipPath: reducedMobile
              ? 'polygon(0 48%, 100% 40%, 100% 100%, 0 100%)'
              : 'polygon(43% 0, 100% 0, 100% 100%, 34% 100%)',
          })
        }
        if (reducedDecor.length) {
          gsap.set(reducedDecor, { display: 'none' })
        }
      })

      return () => media.revert()
    },
    { scope: root, dependencies: [active], revertOnUpdate: true },
  )

  if (!active) return null

  return (
    <section
      className="home-proof"
      ref={root}
      style={plateStyle}
      aria-label="Working World and recruitment routes"
    >
      <div className="home-proof__stage" data-proof-stage>
        <div className="home-proof__world" data-proof-world>
          <article className="home-proof__scene home-proof__scene--working">
            <div
              className="home-proof__media home-proof__media--working"
              data-working-media
              aria-hidden="true"
            />
            <div
              className="home-proof__media home-proof__media--working"
              data-working-atmosphere
              aria-hidden="true"
              style={{
                zIndex: -3,
                clipPath: 'polygon(0 0, 100% 0, 100% 42%, 0 58%)',
                opacity: 0.72,
              }}
            />
            <div
              className="home-proof__media home-proof__media--working"
              data-working-midground
              aria-hidden="true"
              style={{
                zIndex: -1,
                clipPath: 'polygon(38% 16%, 100% 4%, 100% 100%, 55% 100%)',
              }}
            />
            <div
              className="home-proof__light-field"
              data-light-field
              aria-hidden="true"
            />
            <div className="home-proof__threshold" data-threshold aria-hidden="true" />
            <div className="home-proof__copy" data-working-copy>
              <p className="home-proof__label">
                <span aria-hidden="true" /> Working World
              </p>
              <h2>{HOME_MOTION.workingWorld.headline}</h2>
              {HOME_MOTION.workingWorld.support ? <p>{HOME_MOTION.workingWorld.support}</p> : null}
              <div className="home-proof__actions">
                <a href={HOME_MOTION.routes.work} onClick={(event) => handleRoute(event, 'candidates')}>Find Work</a>
                <a href={HOME_MOTION.routes.talent} onClick={(event) => handleRoute(event, 'employers')}>Find Talent</a>
              </div>
            </div>
          </article>

          <article
            className="home-proof__scene home-proof__scene--decision"
            id="route-decision"
            data-decision-scene
          >
            <div
              className="home-proof__media home-proof__media--decision"
              data-decision-media
              aria-hidden="true"
            />
            <div
              className="home-proof__media home-proof__media--decision"
              data-employer-plane
              aria-hidden="true"
              style={{
                zIndex: -3,
              }}
            />
            <div
              className="home-proof__media home-proof__media--decision"
              data-candidate-plane
              aria-hidden="true"
              style={{
                zIndex: -1,
              }}
            />
            <div className="home-proof__decision-shade" aria-hidden="true" />
            <div className="home-proof__copy home-proof__copy--decision" data-decision-copy>
              <p className="home-proof__label">
                Two routes
              </p>
              <h2>{HOME_MOTION.decision.headline}</h2>
              {HOME_MOTION.decision.support ? <p>{HOME_MOTION.decision.support}</p> : null}
            </div>
            <nav className="home-proof__route-rail" data-route-rail aria-label="Choose a route">
              <a href={HOME_MOTION.routes.talent} onClick={(event) => handleRoute(event, 'employers')}>
                <small>For employers</small>
                <strong>Find Talent</strong>
                <span aria-hidden="true">→</span>
              </a>
              <a href={HOME_MOTION.routes.work} onClick={(event) => handleRoute(event, 'candidates')}>
                <small>For candidates</small>
                <strong>Find Work</strong>
                <span aria-hidden="true">→</span>
              </a>
            </nav>
          </article>
        </div>

        <div className="home-proof__continuation" data-continuation>
          <article
            className="home-proof__process"
            data-process-scene
            aria-labelledby="home-proof-process-title"
          >
            <div
              className="home-proof__copy"
              data-process-copy
            >
              <p className="home-proof__label">How the search moves</p>
              <h2 id="home-proof-process-title">
                {HOME_MOTION.process.headline}
              </h2>
              {HOME_MOTION.process.support ? <p>{HOME_MOTION.process.support}</p> : null}
            </div>

            <div
              className="home-proof__process-track"
              data-process-track
              aria-label="Understand, Search, Shortlist, Place"
            >
              {HOME_MOTION.process.stations.map((station, index) => (
                <div
                  className="home-proof__station"
                  data-process-station
                  data-station-index={index}
                  key={station.name}
                >
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{station.name}</strong>
                  {station.proof ? <small>{station.proof}</small> : null}
                </div>
              ))}
              <div
                data-process-foreground
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  zIndex: 3,
                  top: '-12%',
                  left: '58%',
                  width: 'clamp(2.75rem, 7vw, 7rem)',
                  height: '124%',
                  borderInline: '1px solid rgba(242, 238, 231, 0.32)',
                  background:
                    'linear-gradient(90deg, rgba(21, 25, 24, 0.12), rgba(166, 143, 98, 0.4), rgba(21, 25, 24, 0.72))',
                  pointerEvents: 'none',
                }}
              />
              <div
                data-process-handoff
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  zIndex: 5,
                  top: '-18%',
                  left: '48%',
                  width: 'clamp(4rem, 13vw, 12rem)',
                  height: '136%',
                  borderInline: '1px solid rgba(242, 238, 231, 0.38)',
                  background:
                    'linear-gradient(90deg, rgba(21, 25, 24, 0.92), rgba(138, 129, 117, 0.7), rgba(242, 238, 231, 0.18))',
                  pointerEvents: 'none',
                }}
              />
            </div>
          </article>

          <article
            className="home-proof__markets"
            data-markets-scene
            aria-labelledby="home-proof-markets-title"
          >
            <div
              className="home-proof__copy"
              data-markets-copy
            >
              <p className="home-proof__label">Connected markets</p>
              <h2 id="home-proof-markets-title">
                {HOME_MOTION.markets.headline}
              </h2>
              {HOME_MOTION.markets.support ? <p>{HOME_MOTION.markets.support}</p> : null}
            </div>

            <div data-market-rooms aria-label="Industries served">
              {HOME_MOTION.markets.rooms.map((room, index) => (
                <div
                  className="home-proof__market-room"
                  data-market-room
                  data-room-index={index}
                  key={room}
                  style={{
                    backgroundImage: 'var(--home-plate)',
                    backgroundPosition: `${index * 33.333}% 100%`,
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '400% 200%',
                  }}
                >
                  <span data-market-label>{room}</span>
                </div>
              ))}
            </div>
          </article>
        </div>

        <div data-resolution>
          <article
            className="home-proof__sarah"
            data-sarah-scene
            aria-labelledby="home-proof-sarah-title"
          >
            <img
              className="home-proof__sarah-portrait"
              data-sarah-portrait
              src={sarahPortrait}
              alt="Sarah Fell"
              draggable={false}
            />
            <div className="home-proof__copy" data-sarah-copy>
              <p className="home-proof__label">{HOME_MOTION.sarah.eyebrow}</p>
              <h2 id="home-proof-sarah-title">
                {HOME_MOTION.sarah.headline}
              </h2>
              {HOME_MOTION.sarah.support ? <p>{HOME_MOTION.sarah.support}</p> : null}
            </div>
          </article>

          <article
            className="home-proof__placement"
            data-placement-scene
            aria-labelledby="home-proof-placement-title"
          >
            <div
              className="home-proof__media"
              data-placement-media
              aria-hidden="true"
              style={{
                backgroundPosition: '66.667% 100%',
              }}
            />
            <div
              data-placement-evidence
              aria-hidden="true"
              style={{
                position: 'absolute',
                zIndex: 2,
                right: '8%',
                bottom: '18%',
                width: 'clamp(9rem, 28vw, 28rem)',
                height: '1px',
                background:
                  'linear-gradient(90deg, transparent, rgba(166, 143, 98, 0.92), rgba(242, 238, 231, 0.68))',
                boxShadow: '0 0 1.5rem rgba(166, 143, 98, 0.28)',
                pointerEvents: 'none',
              }}
            />
            <div className="home-proof__copy" data-placement-copy>
              <h2 id="home-proof-placement-title">
                {HOME_MOTION.placement.headline}
              </h2>
            </div>
          </article>

          <article
            className="home-proof__mark"
            data-mark-scene
            aria-labelledby="home-proof-mark-title"
          >
            <div
              data-mark-light
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '16% 18%',
                background:
                  'radial-gradient(ellipse, rgba(214, 191, 147, 0.72), rgba(166, 143, 98, 0.22) 42%, transparent 72%)',
                filter: 'blur(2rem)',
                pointerEvents: 'none',
              }}
            />
            <img
              className="home-proof__protected-mark"
              data-protected-mark
              src={protectedLogo}
              alt=""
              aria-hidden="true"
              draggable={false}
            />
            <div className="home-proof__copy" data-mark-copy>
              <h2 id="home-proof-mark-title">{HOME_MOTION.mark.headline}</h2>
            </div>
          </article>

          <article
            className="home-proof__final"
            data-final-scene
            aria-labelledby="home-proof-final-title"
          >
            <div
              data-final-light
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '12% 10%',
                background:
                  'radial-gradient(ellipse, rgba(232, 217, 187, 0.68), rgba(166, 143, 98, 0.18) 46%, transparent 74%)',
                filter: 'blur(2rem)',
                pointerEvents: 'none',
              }}
            />
            <div data-final-threshold aria-hidden="true" />
            <div data-final-threshold aria-hidden="true" />
            <div className="home-proof__copy" data-final-copy>
              <h2 id="home-proof-final-title">{HOME_MOTION.final.headline}</h2>
            </div>
            <nav
              className="home-proof__final-routes"
              data-final-routes
              aria-label="Choose the next route"
            >
              <a href={HOME_MOTION.routes.work} onClick={(event) => handleRoute(event, 'candidates')}>Find Work</a>
              <a href={HOME_MOTION.routes.talent} onClick={(event) => handleRoute(event, 'employers')}>Find Talent</a>
            </nav>
          </article>
        </div>

        <div
          data-occluder
          aria-hidden="true"
          style={{
            position: 'absolute',
            zIndex: 12,
            top: '12%',
            left: '44%',
            width: 'clamp(5rem, 18vw, 18rem)',
            height: '96%',
            borderInline: '1px solid rgba(242, 238, 231, 0.44)',
            background:
              'linear-gradient(90deg, rgba(21, 25, 24, 0.96), rgba(138, 129, 117, 0.82) 52%, rgba(242, 238, 231, 0.28))',
            boxShadow: '0 0 5rem rgba(21, 25, 24, 0.3)',
            opacity: 0,
            pointerEvents: 'none',
          }}
        />
      </div>
    </section>
  )
}

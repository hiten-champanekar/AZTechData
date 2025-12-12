// src/components/ui/3d-card.jsx
"use client";

import React, { useRef } from "react";
import { motion, useMotionValue } from "framer-motion";

export function CardContainer({ children, className = "" }) {
          return <div className={`relative w-full h-full ${className}`}>{children}</div>;
}

export function CardBody({ children, className = "", ...props }) {
          const ref = useRef(null);
          const px = useMotionValue(0);
          const py = useMotionValue(0);

          function handleMouseMove(e) {
                    if (!ref.current) return;
                    const rect = ref.current.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    // tilt range
                    const ry = ((x / rect.width) - 0.5) * 18;
                    const rx = ((y / rect.height) - 0.5) * -12;
                    px.set(ry);
                    py.set(rx);
          }

          function handleMouseLeave() {
                    px.set(0);
                    py.set(0);
          }

          return (
                    <motion.div
                              ref={ref}
                              onMouseMove={handleMouseMove}
                              onMouseLeave={handleMouseLeave}
                              style={{
                                        rotateX: py,
                                        rotateY: px,
                                        transformPerspective: 900,
                                        transformStyle: "preserve-3d",
                              }}
                              className={className}
                              {...props}
                    >
                              {children}
                    </motion.div>
          );
}

export function CardItem({ children, translateZ = 0, className = "", as: Tag = "div", ...props }) {
          const style = {
                    transform: `translateZ(${translateZ}px)`,
                    WebkitTransform: `translateZ(${translateZ}px)`,
          };
          return (
                    <div className={className} style={style} {...props}>
                              <Tag>{children}</Tag>
                    </div>
          );
}

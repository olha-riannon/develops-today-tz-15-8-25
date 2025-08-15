import { useState } from "react";

export type MenuItem = {
  label: string;
  subItems?: MenuItem[];
};

export type SidebarMenuProps = {
  items: MenuItem[];
  isOpen: boolean;
  onClose: () => void;
};

export const SidebarMenu = ({ items, isOpen, onClose }: SidebarMenuProps) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.4)",
            zIndex: 10,
          }}
        />
      )}

      {/* Sidebar */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          width: "320px",
          height: "100vh",
          backgroundColor: "#fff",
          borderRadius: "8px 0 0 8px",
          boxShadow: "-4px 0 20px rgba(0,0,0,0.2)",
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.4s ease",
          zIndex: 20,
          padding: "1.5rem 1rem",
          overflowY: "auto",
          fontFamily: "sans-serif",
        }}
      >
        {items.map((item, idx) => {
          const isExpanded = expandedIndex === idx;
          return (
            <div key={idx} style={{ marginBottom: "1rem" }}>
              <div
                style={{
                  cursor: item.subItems ? "pointer" : "default",
                  fontWeight: "600",
                  padding: "0.5rem 0.75rem",
                  borderRadius: "6px",
                  transition: "background 0.2s",
                }}
                onClick={() =>
                  item.subItems
                    ? setExpandedIndex(isExpanded ? null : idx)
                    : undefined
                }
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#f0f0f0")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "transparent")
                }
              >
                {item.label}
              </div>

              {item.subItems && (
                <div
                  style={{
                    maxHeight: isExpanded ? 500 : 0,
                    overflow: "hidden",
                    transition: "max-height 0.4s ease, opacity 0.4s ease",
                    opacity: isExpanded ? 1 : 0,
                    paddingLeft: "1rem",
                  }}
                >
                  {item.subItems.map((sub, subIdx) => (
                    <div
                      key={subIdx}
                      style={{
                        padding: "0.3rem 0.5rem",
                        borderRadius: "4px",
                        transition:
                          "background 0.2s, transform 0.4s ease, opacity 0.4s ease",
                        transform: isExpanded
                          ? "translateY(0)"
                          : "translateY(-5px)",
                        opacity: isExpanded ? 1 : 0,
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.backgroundColor = "#f9f9f9")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.backgroundColor = "transparent")
                      }
                    >
                      {sub.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
};

import React, { Component } from "react";
import { ChevronDown, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
  loading: boolean;
}

interface CategoryFilterState {
  isOpen: boolean;
}

class CategoryFilter extends Component<CategoryFilterProps, CategoryFilterState> {
  private dropdownRef: React.RefObject<HTMLDivElement>;

  constructor(props: CategoryFilterProps) {
    super(props);
    this.state = {
      isOpen: false,
    };
    this.dropdownRef = React.createRef();
  }

  componentDidMount() {
    document.addEventListener("mousedown", this.handleClickOutside);
  }

  componentWillUnmount() {
    document.removeEventListener("mousedown", this.handleClickOutside);
  }

  handleClickOutside = (event: MouseEvent) => {
    if (
      this.dropdownRef.current &&
      !this.dropdownRef.current.contains(event.target as Node)
    ) {
      this.setState({ isOpen: false });
    }
  };

  toggleDropdown = () => {
    this.setState((prevState) => ({ isOpen: !prevState.isOpen }));
  };

  handleSelect = (category: string | null) => {
    this.props.onCategoryChange(category);
    this.setState({ isOpen: false });
  };

  render() {
    const { categories, selectedCategory, loading } = this.props;
    const { isOpen } = this.state;

    return (
      <div
        ref={this.dropdownRef}
        style={{
          position: "relative",
          display: "inline-block",
        }}
      >
        <button
          onClick={this.toggleDropdown}
          disabled={loading}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.75rem 1rem",
            borderRadius: "0.75rem",
            border: "1px solid hsl(var(--border))",
            fontSize: "0.875rem",
            fontWeight: 500,
            cursor: loading ? "not-allowed" : "pointer",
            transition: "all 0.2s",
            minWidth: "180px",
            justifyContent: "space-between",
          }}
          className="bg-card text-foreground hover:border-primary/50"
        >
          <span
            style={{
              textTransform: "capitalize",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {selectedCategory || "All Categories"}
          </span>
          <ChevronDown
            style={{
              width: "1rem",
              height: "1rem",
              transition: "transform 0.2s",
              transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
              flexShrink: 0,
            }}
            className="text-muted-foreground"
          />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              style={{
                position: "absolute",
                top: "calc(100% + 0.5rem)",
                left: 0,
                minWidth: "100%",
                borderRadius: "0.75rem",
                border: "1px solid hsl(var(--border))",
                boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
                overflow: "hidden",
                zIndex: 50,
              }}
              className="bg-card"
            >
              <ul
                style={{
                  padding: "0.5rem",
                  margin: 0,
                  listStyle: "none",
                  maxHeight: "300px",
                  overflowY: "auto",
                }}
              >
                <li>
                  <button
                    onClick={() => this.handleSelect(null)}
                    style={{
                      width: "100%",
                      padding: "0.625rem 0.75rem",
                      textAlign: "left",
                      borderRadius: "0.5rem",
                      fontSize: "0.875rem",
                      cursor: "pointer",
                      border: "none",
                      transition: "background-color 0.15s",
                      fontWeight: !selectedCategory ? 600 : 400,
                    }}
                    className={`${
                      !selectedCategory
                        ? "bg-primary/10 text-primary"
                        : "bg-transparent text-foreground hover:bg-secondary"
                    }`}
                  >
                    All Categories
                  </button>
                </li>
                {categories.map((category) => (
                  <li key={category}>
                    <button
                      onClick={() => this.handleSelect(category)}
                      style={{
                        width: "100%",
                        padding: "0.625rem 0.75rem",
                        textAlign: "left",
                        borderRadius: "0.5rem",
                        fontSize: "0.875rem",
                        textTransform: "capitalize",
                        cursor: "pointer",
                        border: "none",
                        transition: "background-color 0.15s",
                        fontWeight: selectedCategory === category ? 600 : 400,
                      }}
                      className={`${
                        selectedCategory === category
                          ? "bg-primary/10 text-primary"
                          : "bg-transparent text-foreground hover:bg-secondary"
                      }`}
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        {selectedCategory && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            onClick={() => this.handleSelect(null)}
            style={{
              position: "absolute",
              top: "50%",
              right: "2.5rem",
              transform: "translateY(-50%)",
              padding: "0.25rem",
              borderRadius: "9999px",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            className="bg-muted hover:bg-muted/80 text-muted-foreground"
          >
            <X style={{ width: "0.75rem", height: "0.75rem" }} />
          </motion.button>
        )}
      </div>
    );
  }
}

export default CategoryFilter;

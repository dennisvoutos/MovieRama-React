import React, { useState, useEffect } from "react";
import { Row, Col, Spin, Button, Empty, Alert } from "antd";
import { LoadingOutlined, ReloadOutlined } from "@ant-design/icons";
import MovieCard from "./MovieCard";
import styles from "../styles/MovieGrid.module.css";

const MovieGrid = ({
  items = [],
  loading = false,
  error = null,
  hasMore = false,
  onLoadMore,
  onItemClick,
  genres = [],
  title,
  showRating = true,
  showGenres = false,
  cardSize = "default",
  emptyMessage = "No movies found",
  columns = { xs: 2, sm: 3, md: 4, lg: 5, xl: 5, xxl: 5 },
}) => {
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    setLoadingMore(false);
  }, [items]);

  const handleLoadMore = async () => {
    if (!onLoadMore || loadingMore) return;
    setLoadingMore(true);
    try {
      await onLoadMore();
    } finally {
      setLoadingMore(false);
    }
  };

  const handleRetry = () => {
    if (onLoadMore) {
      onLoadMore();
    }
  };

  if (loading && items.length === 0) {
    return (
      <div className={styles.loadingContainer}>
        <Spin
          size="large"
          indicator={<LoadingOutlined className={styles.loadingIcon} />}
        />
        <div className={styles.loadingText}>Loading movies...</div>
      </div>
    );
  }

  if (error && items.length === 0) {
    return (
      <div className={styles.errorContainer}>
        <Alert
          message="Error Loading Content"
          description={
            error.message || "Failed to load movies. Please try again."
          }
          type="error"
          showIcon
          className={styles.errorAlert}
          action={
            <Button
              size="small"
              danger
              icon={<ReloadOutlined />}
              onClick={handleRetry}
            >
              Retry
            </Button>
          }
        />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className={styles.emptyContainer}>
        <Empty
          description={emptyMessage}
          className={styles.emptyState}
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
      </div>
    );
  }

  return (
    <div className={styles.gridContainer}>
      {title && (
        <div className={styles.gridHeader}>
          <h2 className={styles.gridTitle}>{title}</h2>
          <div className={styles.gridCount}>
            {items.length} {items.length === 1 ? "item" : "items"}
          </div>
        </div>
      )}

      <Row gutter={[16, 24]} className={styles.movieGrid}>
        {items.map((item, index) => (
          <Col
            key={`${item.id}-${index}`}
            xs={columns.xs}
            sm={columns.sm}
            md={columns.md}
            lg={columns.lg}
            xl={columns.xl}
            xxl={columns.xxl}
            className={styles.gridItem}
          >
            <MovieCard
              item={item}
              onClick={onItemClick}
              showRating={showRating}
              showGenres={showGenres}
              genres={genres}
              size={cardSize}
            />
          </Col>
        ))}
      </Row>

      {/* Load More Button */}
      {hasMore && (
        <div className={styles.loadMoreContainer}>
          <Button
            type="primary"
            size="large"
            loading={loadingMore}
            onClick={handleLoadMore}
            className={styles.loadMoreButton}
            disabled={loading}
          >
            {loadingMore ? "Loading..." : "Load More"}
          </Button>
        </div>
      )}

      {/* Loading indicator for additional items */}
      {loading && items.length > 0 && (
        <div className={styles.loadingMoreContainer}>
          <Spin
            indicator={<LoadingOutlined className={styles.loadingMoreIcon} />}
          />
          <span className={styles.loadingMoreText}>Loading more...</span>
        </div>
      )}

      {/* Error state for additional items */}
      {error && items.length > 0 && (
        <div className={styles.errorMoreContainer}>
          <Alert
            message="Failed to load more items"
            type="error"
            showIcon
            className={styles.errorMoreAlert}
            action={
              <Button size="small" danger onClick={handleRetry}>
                Retry
              </Button>
            }
          />
        </div>
      )}
    </div>
  );
};

export default MovieGrid;

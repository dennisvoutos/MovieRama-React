import React, { useState, useEffect, useCallback } from "react";
import {
  Modal,
  Tabs,
  Rate,
  Tag,
  Button,
  Spin,
  Divider,
  Avatar,
  List,
  Typography,
  Row,
  Col,
  Alert,
  Image,
} from "antd";
import {
  PlayCircleOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  StarOutlined,
  UserOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import { movieService, tvService, utils } from "../services";
import MovieCard from "./MovieCard";
import styles from "../styles/MovieModal.module.css";

const { TabPane } = Tabs;
const { Text, Paragraph } = Typography;

const MovieModal = ({ visible, onClose, item, onItemClick }) => {
  const [loading, setLoading] = useState(false);
  const [details, setDetails] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [error, setError] = useState(null);

  const loadDetails = useCallback(async () => {
    if (!item) return;

    setLoading(true);
    setError(null);

    try {
      const mediaType = utils.getMediaType(item);
      const service = mediaType === "movie" ? movieService : tvService;
      const response = await service.getDetails(item.id);
      setDetails(response);
    } catch (err) {
      console.error("Error loading details:", err);
      setError("Failed to load details. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [item]);

  useEffect(() => {
    if (visible && item) {
      loadDetails();
    }
  }, [visible, item, loadDetails]);

  const handleClose = () => {
    setActiveTab("overview");
    setDetails(null);
    setError(null);
    onClose();
  };

  const formatRuntime = (runtime) => {
    if (!runtime) return "N/A";
    const hours = Math.floor(runtime / 60);
    const minutes = runtime % 60;
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  };

  const getTrailerUrl = () => {
    if (!details?.videos?.results) return null;
    const trailer = details.videos.results.find(
      (video) => video.type === "Trailer" && video.site === "YouTube"
    );
    return trailer ? `https://www.youtube.com/watch?v=${trailer.key}` : null;
  };

  if (!item) return null;

  const title = utils.getDisplayTitle(item);
  const releaseDate = utils.getDisplayDate(item);
  const year = utils.getYear(releaseDate);
  const rating = utils.formatRating(item.vote_average);
  const posterUrl =
    item.poster_url || utils.getImageUrl(item.poster_path, "w500");
  const backdropUrl =
    item.backdrop_url || utils.getImageUrl(item.backdrop_path, "w1280");

  return (
    <Modal
      title={null}
      visible={visible}
      onCancel={handleClose}
      footer={null}
      width={900}
      className={styles.movieModal}
      closeIcon={<CloseOutlined className={styles.closeIcon} />}
      destroyOnClose
    >
      <div className={styles.modalContent}>
        {/* Header with backdrop */}
        <div
          className={styles.modalHeader}
          style={{
            backgroundImage: backdropUrl ? `url(${backdropUrl})` : "none",
          }}
        >
          <div className={styles.headerOverlay}>
            <div className={styles.headerContent}>
              <div className={styles.posterContainer}>
                <Image
                  src={posterUrl}
                  alt={title}
                  className={styles.modalPoster}
                  preview={false}
                  fallback="/placeholder-poster.png"
                />
              </div>

              <div className={styles.titleInfo}>
                <h1 className={styles.modalTitle}>{title}</h1>

                <div className={styles.metaInfo}>
                  <div className={styles.metaItem}>
                    <CalendarOutlined className={styles.metaIcon} />
                    <span>{year}</span>
                  </div>

                  {details?.runtime && (
                    <div className={styles.metaItem}>
                      <ClockCircleOutlined className={styles.metaIcon} />
                      <span>{formatRuntime(details.runtime)}</span>
                    </div>
                  )}

                  {item.vote_average > 0 && (
                    <div className={styles.metaItem}>
                      <StarOutlined className={styles.metaIcon} />
                      <span>{rating}</span>
                      <Rate
                        disabled
                        allowHalf
                        value={item.vote_average / 2}
                        className={styles.headerRating}
                      />
                    </div>
                  )}
                </div>

                {details?.genres && (
                  <div className={styles.genreContainer}>
                    {details.genres.map((genre) => (
                      <Tag key={genre.id} className={styles.genreTag}>
                        {genre.name}
                      </Tag>
                    ))}
                  </div>
                )}

                {getTrailerUrl() && (
                  <Button
                    type="primary"
                    icon={<PlayCircleOutlined />}
                    size="large"
                    className={styles.trailerButton}
                    onClick={() => window.open(getTrailerUrl(), "_blank")}
                  >
                    Watch Trailer
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <div className={styles.modalBody}>
          {loading ? (
            <div className={styles.loadingContainer}>
              <Spin size="large" />
              <div className={styles.loadingText}>Loading details...</div>
            </div>
          ) : error ? (
            <Alert
              message="Error"
              description={error}
              type="error"
              showIcon
              action={
                <Button size="small" onClick={loadDetails}>
                  Retry
                </Button>
              }
            />
          ) : (
            <Tabs
              activeKey={activeTab}
              onChange={setActiveTab}
              className={styles.modalTabs}
            >
              <TabPane tab="Overview" key="overview">
                <div className={styles.overviewContent}>
                  {(item.overview || details?.overview) && (
                    <>
                      <h3 className={styles.sectionTitle}>Plot Summary</h3>
                      <Paragraph className={styles.overview}>
                        {details?.overview || item.overview}
                      </Paragraph>
                      <Divider className={styles.divider} />
                    </>
                  )}

                  {details?.credits?.cast && (
                    <>
                      <h3 className={styles.sectionTitle}>Cast</h3>
                      <div className={styles.castContainer}>
                        {details.credits.cast.slice(0, 8).map((person) => (
                          <div key={person.id} className={styles.castMember}>
                            <Avatar
                              size={64}
                              src={
                                person.profile_path
                                  ? utils.getImageUrl(
                                      person.profile_path,
                                      "w185"
                                    )
                                  : null
                              }
                              icon={<UserOutlined />}
                              className={styles.castAvatar}
                            />
                            <div className={styles.castInfo}>
                              <Text className={styles.castName}>
                                {person.name}
                              </Text>
                              <Text className={styles.castCharacter}>
                                {person.character}
                              </Text>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </TabPane>

              <TabPane tab="Reviews" key="reviews">
                <div className={styles.reviewsContent}>
                  {details?.reviews?.results?.length > 0 ? (
                    <List
                      dataSource={details.reviews.results.slice(0, 5)}
                      renderItem={(review) => (
                        <List.Item className={styles.reviewItem}>
                          <div className={styles.reviewContent}>
                            <div className={styles.reviewHeader}>
                              <Text strong className={styles.reviewAuthor}>
                                {review.author}
                              </Text>
                              {review.author_details?.rating && (
                                <Rate
                                  disabled
                                  value={review.author_details.rating / 2}
                                  className={styles.reviewRating}
                                />
                              )}
                            </div>
                            <Paragraph
                              className={styles.reviewText}
                              ellipsis={{ rows: 4, expandable: true }}
                            >
                              {review.content}
                            </Paragraph>
                          </div>
                        </List.Item>
                      )}
                    />
                  ) : (
                    <div className={styles.noContent}>
                      <Text className={styles.noContentText}>
                        No reviews available
                      </Text>
                    </div>
                  )}
                </div>
              </TabPane>

              <TabPane tab="Similar" key="similar">
                <div className={styles.similarContent}>
                  {details?.similar?.results?.length > 0 ? (
                    <Row gutter={[16, 16]}>
                      {details.similar.results.slice(0, 12).map((similar) => (
                        <Col key={similar.id} xs={12} sm={8} md={6} lg={4}>
                          <MovieCard
                            item={similar}
                            onClick={onItemClick}
                            size="small"
                            showRating={false}
                          />
                        </Col>
                      ))}
                    </Row>
                  ) : (
                    <div className={styles.noContent}>
                      <Text className={styles.noContentText}>
                        No similar content found
                      </Text>
                    </div>
                  )}
                </div>
              </TabPane>
            </Tabs>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default MovieModal;

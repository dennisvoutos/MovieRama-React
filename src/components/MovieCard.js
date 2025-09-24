import React from "react";
import { Card, Rate, Tag, Tooltip, Image } from "antd";
import {
  PlayCircleOutlined,
  CalendarOutlined,
  StarOutlined,
} from "@ant-design/icons";
import { utils } from "../services";
import styles from "../styles/MovieCard.module.css";

const { Meta } = Card;

const MovieCard = ({
  item,
  onClick,
  showRating = true,
  showGenres = false,
  genres = [],
  size = "default", // 'small', 'default', 'large'
}) => {
  const title = utils.getDisplayTitle(item);
  const releaseDate = utils.getDisplayDate(item);
  const year = utils.getYear(releaseDate);
  const rating = utils.formatRating(item.vote_average);
  const mediaType = utils.getMediaType(item);
  const posterUrl =
    item.poster_url || utils.getImageUrl(item.poster_path, "w500");

  const getGenreNames = () => {
    if (!showGenres || !item.genre_ids || !genres.length) return [];
    return item.genre_ids
      .map((id) => genres.find((genre) => genre.id === id)?.name)
      .filter(Boolean)
      .slice(0, 2); // Show max 2 genres
  };

  const cardClass = `${styles.movieCard} ${styles[`size-${size}`]}`;

  const handleCardClick = (e) => {
    e.preventDefault();
    if (onClick) {
      onClick(item);
    }
  };

  return (
    <Card
      hoverable
      className={cardClass}
      cover={
        <div className={styles.imageContainer} onClick={handleCardClick}>
          <Image
            alt={title}
            src={posterUrl}
            className={styles.posterImage}
            preview={false}
            fallback="/placeholder-poster.png"
          />
          <div className={styles.overlay}>
            <PlayCircleOutlined className={styles.playIcon} />
            <div className={styles.overlayText}>View Details</div>
          </div>
          {mediaType && (
            <div className={styles.mediaTypeBadge}>
              {mediaType === "movie" ? "Movie" : "TV Show"}
            </div>
          )}
        </div>
      }
      onClick={handleCardClick}
    >
      <Meta
        title={
          <Tooltip title={title}>
            <div className={styles.cardTitle}>{title}</div>
          </Tooltip>
        }
        description={
          <div className={styles.cardDescription}>
            {releaseDate && (
              <div className={styles.releaseInfo}>
                <CalendarOutlined className={styles.icon} />
                <span>{year}</span>
              </div>
            )}

            {showRating && item.vote_average > 0 && (
              <div className={styles.ratingInfo}>
                <StarOutlined className={styles.icon} />
                <span className={styles.ratingText}>{rating}</span>
                <Rate
                  disabled
                  allowHalf
                  value={item.vote_average / 2}
                  className={styles.ratingStars}
                />
              </div>
            )}

            {showGenres && (
              <div className={styles.genreContainer}>
                {getGenreNames().map((genre, index) => (
                  <Tag key={index} className={styles.genreTag} size="small">
                    {genre}
                  </Tag>
                ))}
              </div>
            )}

            {item.overview && (
              <div className={styles.overview}>
                {item.overview.length > 100
                  ? `${item.overview.substring(0, 100)}...`
                  : item.overview}
              </div>
            )}
          </div>
        }
      />
    </Card>
  );
};

export default MovieCard;
